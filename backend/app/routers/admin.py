from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.audit_log import AuditLog

router = APIRouter()


@router.get("/admin/stats")
def get_stats(db: Session = Depends(get_db)):

    total_requests = db.query(AuditLog).count()

    fraud_cases = (
        db.query(AuditLog)
        .filter(AuditLog.intent == "FRAUD_TRANSACTION")
        .count()
    )

    lost_cards = (
        db.query(AuditLog)
        .filter(AuditLog.intent == "LOST_CARD")
        .count()
    )

    success_rate = (
        round(((total_requests - fraud_cases) / total_requests) * 100)
        if total_requests > 0
        else 100
    )

    return {
        "total_requests": total_requests,
        "fraud_cases": fraud_cases,
        "lost_cards": lost_cards,
        "avg_resolution_time": "3 sec",
        "ai_resolution_rate": f"{success_rate}%"
    }