def resolve(intent, fraud, policy):
    return {
        "intent": intent,
        "risk": fraud["risk"],
        "action": fraud["action"],
        "replacement": policy["replacement"],
        "virtual_card": policy["virtual_card"],
        "otp_required": policy["otp_required"]
    }