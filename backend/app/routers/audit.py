from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.audit_log import AuditLog

router = APIRouter()


@router.get("/audit")
def get_audit_logs(db: Session = Depends(get_db)):
    logs = db.query(AuditLog).order_by(AuditLog.id.desc()).all()

    return [
        {
            "id": log.id,
            "user_message": log.user_message,
            "intent": log.intent,
            "risk": log.risk,
            "action": log.action,
            "status": log.status,
        }
        for log in logs
    ]