def detect_intent(message: str):
    message = message.lower()

    if "lost" in message and "card" in message:
        return {
            "intent": "LOST_CARD",
            "confidence": 0.98
        }

    if "fraud" in message:
        return {
            "intent": "FRAUD_TRANSACTION",
            "confidence": 0.95
        }

    return {
        "intent": "GENERAL_QUERY",
        "confidence": 0.70
    }