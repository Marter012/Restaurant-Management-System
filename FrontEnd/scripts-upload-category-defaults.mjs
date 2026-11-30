// Ejecutar desde FrontEnd: node ../FrontEnd/scripts-upload-category-defaults.mjs
// Requiere CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY y CLOUDINARY_API_SECRET.
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const folder = 'boutique-sabores/categorias';
const files = ['pollo','carne','milanesa','pastas','tartas','empanadas','pizza','guarniciones','sandwiches','minutas','ensaladas','postres','bebidas','congelados','panificados'];
const cloud = process.env.CLOUDINARY_CLOUD_NAME;
const key = process.env.CLOUDINARY_API_KEY;
const secret = process.env.CLOUDINARY_API_SECRET;
if (!cloud || !key || !secret) throw new Error('Definí CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY y CLOUDINARY_API_SECRET.');
for (const name of files) {
  const file = await readFile(path.join(root, 'src/assets/images/categories', `cat-${name}.jpg`));
  const timestamp = Math.floor(Date.now() / 1000);
  const params = { folder, public_id: name, timestamp };
  const base = Object.keys(params).sort().map(k => `${k}=${params[k]}`).join('&');
  const signature = createHash('sha1').update(base + secret).digest('hex');
  const form = new FormData();
  form.append('file', new Blob([file], { type: 'image/jpeg' }), `${name}.jpg`);
  form.append('api_key', key); form.append('timestamp', String(timestamp));
  form.append('folder', folder); form.append('public_id', name); form.append('signature', signature);
  const response = await fetch(`https://api.cloudinary.com/v1_1/${cloud}/image/upload`, { method: 'POST', body: form });
  if (!response.ok) throw new Error(`Falló ${name}: ${response.status} ${await response.text()}`);
  const result = await response.json();
  console.log(`${name}: ${result.secure_url} (${result.public_id})`);
}
