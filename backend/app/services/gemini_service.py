import os
import json
import google.generativeai as genai

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-2.5-flash")


def analyze_message(message):
    prompt = f"""
You are an AI banking assistant.

Analyze this customer message:

"{message}"

Return ONLY valid JSON in this format:

{{
    "intent":"LOST_CARD",
    "risk":"MEDIUM",
    "action":"BLOCK_CARD"
}}

Possible intents:

LOST_CARD
FRAUD_TRANSACTION
GENERAL_QUERY

Possible risk:

LOW
MEDIUM
HIGH

Possible actions:

BLOCK_CARD
FREEZE_CARD
ESCALATE
ANSWER
"""

    response = model.generate_content(prompt)

    return json.loads(response.text)