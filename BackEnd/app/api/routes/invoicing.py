from datetime import datetime, timezone
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from typing import Optional
from pathlib import Path
from app.api.dependencies.auth import require_admin
from app.database.connection import database
from app.config.settings import settings

router = APIRouter(prefix="/invoicing", tags=["Facturación ARCA"])

class InvoiceDraft(BaseModel):
    order_id: Optional[str] = None
    voucher_type: str = Field(pattern="^(A|B|C|NC-A|NC-B|NC-C)$")
    receiver_name: str
    receiver_document_type: int = 99
    receiver_document_number: str = "0"
    total: float = Field(gt=0)
    concept: str = "Productos alimenticios"

@router.get("/status")
async def status(_=Depends(require_admin)):
    cuit = str(getattr(settings, "ARCA_CUIT", "") or "")
    point_of_sale = int(getattr(settings, "ARCA_POINT_OF_SALE", 0) or 0)
    environment = str(getattr(settings, "ARCA_ENVIRONMENT", "homologacion") or "homologacion").lower()
    cert_path = str(getattr(settings, "ARCA_CERT_PATH", "") or "")
    key_path = str(getattr(settings, "ARCA_KEY_PATH", "") or "")
    cert_exists = bool(cert_path and Path(cert_path).is_file())
    key_exists = bool(key_path and Path(key_path).is_file())
    cuit_valid = len("".join(char for char in cuit if char.isdigit())) == 11
    environment_valid = environment in {"homologacion", "produccion"}
    configured = bool(cuit_valid and point_of_sale > 0 and cert_exists and key_exists and environment_valid)
    return {
        "provider": "ARCA WSFEv1",
        "environment": environment,
        "configured": configured,
        "ready_to_issue": False,
        "cuit": cuit,
        "point_of_sale": point_of_sale,
        "certificate_configured": cert_exists,
        "private_key_configured": key_exists,
        "environment_valid": environment_valid,
        "message": "Credenciales y archivos detectados. La emisión permanece bloqueada hasta implementar y validar la autenticación WSAA, consultar puntos de venta y autorizar comprobantes WSFEv1." if configured else "Completá CUIT, punto de venta, ambiente y las rutas de certificado X.509 y clave privada en las variables de entorno del backend.",
    }

@router.get("/invoices")
async def list_invoices(limit: int = 100, _=Depends(require_admin)):
    rows = await database["arca_invoices"].find({}, {"_id": 0}).sort("created_at", -1).to_list(max(1, min(limit, 500)))
    return rows

@router.post("/drafts")
async def create_draft(payload: InvoiceDraft, user=Depends(require_admin)):
    now = datetime.now(timezone.utc)
    doc = payload.model_dump()
    doc.update({"status": "draft", "created_at": now.isoformat(), "created_by": user["sub"], "environment": getattr(settings, "ARCA_ENVIRONMENT", "homologacion"), "provider": "ARCA WSFEv1"})
    await database["arca_invoices"].insert_one(doc)
    doc.pop("_id", None)
    return doc

@router.post("/invoices/{invoice_id}/issue")
async def issue_invoice(invoice_id: str, _=Depends(require_admin)):
    # Fail closed: never simulate CAE or mark a draft as authorized.
    raise HTTPException(status_code=503, detail="Emisión ARCA no habilitada: faltan configurar y validar certificado X.509, clave privada, CUIT, punto de venta y autorización WSFEv1. El borrador permanece guardado.")
