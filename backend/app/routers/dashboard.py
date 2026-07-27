from fastapi import APIRouter

router = APIRouter()

@router.get("/dashboard")
def get_dashboard():
    return {
        "customer": {
            "name": "John Doe",
            "email": "demo@amex.com"
        },
        "card": {
            "type": "American Express Platinum",
            "number": "**** **** **** 4567",
            "status": "Active"
        },
        "reward_points": 25680,
        "recent_requests": [
            "Reward Points Inquiry",
            "Billing Statement Download",
            "Travel Benefits"
        ]
    }