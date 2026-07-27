def policy_check(intent):
    if intent == "LOST_CARD":
        return {
            "replacement": True,
            "virtual_card": True,
            "otp_required": True
        }

    return {
        "replacement": False,
        "virtual_card": False,
        "otp_required": False
    }