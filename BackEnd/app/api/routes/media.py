import hashlib
import time
import httpx
from fastapi import APIRouter, Depends, File, HTTPException, UploadFile
from app.api.dependencies.auth import require_admin
from app.config.settings import settings
router = APIRouter(prefix='/media', tags=['Media'])
MAX_IMAGE_BYTES = 5 * 1024 * 1024
ALLOWED_TYPES = {'image/jpeg', 'image/png', 'image/webp'}

def _cloudinary_config():
    cloud = getattr(settings, 'CLOUDINARY_CLOUD_NAME', '')
    key = getattr(settings, 'CLOUDINARY_API_KEY', '')
    secret = getattr(settings, 'CLOUDINARY_API_SECRET', '')
    if not all((cloud, key, secret)):
        raise HTTPException(status_code=503, detail='Cloudinary no está configurado. Completá CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY y CLOUDINARY_API_SECRET en el backend.')
    return (cloud, key, secret)

@router.post('/upload')
async def upload_image(file: UploadFile=File(...), folder: str='boutique/productos', _=Depends(require_admin)):
    cloud, key, secret = _cloudinary_config()
    if file.content_type not in ALLOWED_TYPES:
        raise HTTPException(status_code=415, detail='Formato no permitido. Usá JPG, PNG o WebP.')
    content = await file.read(MAX_IMAGE_BYTES + 1)
    if not content or len(content) > MAX_IMAGE_BYTES:
        raise HTTPException(status_code=413, detail='La imagen debe pesar como máximo 5 MB.')
    safe_folder = '/'.join((part for part in folder.split('/') if part.replace('-', '').replace('_', '').isalnum()))
    timestamp = int(time.time())
    params = {'folder': safe_folder or 'boutique/productos', 'timestamp': timestamp}
    signature_base = '&'.join((f'{k}={params[k]}' for k in sorted(params)))
    signature = hashlib.sha1((signature_base + secret).encode()).hexdigest()
    data = {**params, 'api_key': key, 'signature': signature, 'file': (file.filename or 'image', content, file.content_type)}
    async with httpx.AsyncClient(timeout=45) as client:
        response = await client.post(f'https://api.cloudinary.com/v1_1/{cloud}/image/upload', data={k: v for k, v in data.items() if k != 'file'}, files={'file': data['file']})
    if response.status_code >= 400:
        raise HTTPException(status_code=502, detail='Cloudinary no pudo almacenar la imagen.')
    result = response.json()
    return {'image': result['secure_url'], 'image_public_id': result['public_id'], 'width': result.get('width'), 'height': result.get('height'), 'format': result.get('format')}

@router.delete('/{public_id:path}')
async def delete_image(public_id: str, _=Depends(require_admin)):
    cloud, key, secret = _cloudinary_config()
    timestamp = int(time.time())
    params = {'public_id': public_id, 'timestamp': timestamp}
    signature_base = '&'.join((f'{k}={params[k]}' for k in sorted(params)))
    signature = hashlib.sha1((signature_base + secret).encode()).hexdigest()
    async with httpx.AsyncClient(timeout=30) as client:
        response = await client.post(f'https://api.cloudinary.com/v1_1/{cloud}/image/destroy', data={**params, 'api_key': key, 'signature': signature})
    if response.status_code >= 400:
        raise HTTPException(status_code=502, detail='No se pudo eliminar la imagen en Cloudinary.')
    return {'success': response.json().get('result') in {'ok', 'not found'}}

@router.post('/migrate-legacy')
async def migrate_legacy_images(_=Depends(require_admin)):
    """Migra imágenes Data URL existentes a Cloudinary sin alterar documentos funcionales."""
    import base64
    import re
    from app.database.connection import database
    cloud, key, secret = _cloudinary_config()
    migrated = {'products': 0, 'promotions': 0, 'failed': 0, 'skipped': 0}

    async def migrate_collection(collection_name: str, folder: str, counter: str):
        cursor = database[collection_name].find({'image': {'$regex': '^data:image/'}})
        async for document in cursor:
            try:
                data_url = document.get('image', '')
                match = re.match('^data:(image/(?:jpeg|png|webp));base64,(.+)$', data_url, re.DOTALL)
                if not match:
                    migrated['skipped'] += 1
                    continue
                mime, encoded = match.groups()
                content = base64.b64decode(encoded, validate=True)
                if len(content) > MAX_IMAGE_BYTES:
                    migrated['skipped'] += 1
                    continue
                timestamp = int(time.time())
                public_id = f"{document.get('_id')}-{timestamp}"
                params = {'folder': folder, 'public_id': public_id, 'timestamp': timestamp}
                signature_base = '&'.join((f'{k}={params[k]}' for k in sorted(params)))
                signature = hashlib.sha1((signature_base + secret).encode()).hexdigest()
                async with httpx.AsyncClient(timeout=45) as client:
                    response = await client.post(f'https://api.cloudinary.com/v1_1/{cloud}/image/upload', data={**params, 'api_key': key, 'signature': signature}, files={'file': (f'{public_id}', content, mime)})
                if response.status_code >= 400:
                    migrated['failed'] += 1
                    continue
                uploaded = response.json()
                await database[collection_name].update_one({'_id': document['_id']}, {'$set': {'image': uploaded['secure_url'], 'image_public_id': uploaded['public_id']}})
                migrated[counter] += 1
            except Exception:
                migrated['failed'] += 1
    await migrate_collection('products', 'boutique/productos', 'products')
    await migrate_collection('promotions', 'boutique/promociones', 'promotions')
    return {'success': migrated['failed'] == 0, **migrated}