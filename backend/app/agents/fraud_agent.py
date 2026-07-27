def fraud_check(intent):
    if intent == "LOST_CARD":
        return {
            "risk": "MEDIUM",
            "action": "BLOCK_CARD"
        }

    if intent == "FRAUD_TRANSACTION":
        return {
            "risk": "HIGH",
            "action": "FREEZE_ACCOUNT"
        }

    return {
        "risk": "LOW",
        "action": "NONE"
    }