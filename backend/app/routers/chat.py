from fastapi import APIRouter, Depends
from pydantic import BaseModel
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.audit_log import AuditLog

from app.agents.intent_agent import detect_intent
from app.agents.fraud_agent import fraud_check
from app.agents.policy_agent import policy_check
from app.agents.resolution_agent import resolve
from app.services.gemini_service import analyze_message

router = APIRouter()


class ChatRequest(BaseModel):
    message: str


@router.post("/chat")
def chat(request: ChatRequest, db: Session = Depends(get_db)):

    try:
        ai = analyze_message(request.message)
        intent = ai["intent"]

    except Exception:
        intent_result = detect_intent(request.message)
        intent = intent_result["intent"]

    fraud_result = fraud_check(intent)
    policy_result = policy_check(intent)

    final_result = resolve(
        intent,
        fraud_result,
        policy_result,
    )

    log = AuditLog(
        user_message=request.message,
        intent=final_result["intent"],
        risk=final_result["risk"],
        action=final_result["action"],
        status="Completed",
    )

    db.add(log)
    db.commit()

    return {
        "timeline": [
            {
                "step": "Customer Request",
                "status": "Completed",
                "description": request.message
            },
            {
                "step": "Intent Detection",
                "status": "Completed",
                "description": final_result["intent"]
            },
            {
                "step": "Fraud Analysis",
                "status": "Completed",
                "description": final_result["risk"]
            },
            {
                "step": "Policy Check",
                "status": "Completed",
                "description": "Replacement & Virtual Card Eligible"
            },
            {
                "step": "Resolution",
                "status": "Completed",
                "description": final_result["action"]
            }
        ],
        "result": final_result
    }