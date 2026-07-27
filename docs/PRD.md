# AmEx OneAgent

## Tagline
One AI Agent. Complete Customer Resolution.

## Problem Statement

Customer service requests such as lost cards, fraudulent transactions, and payment issues often require customers to interact with multiple support agents and systems. This leads to longer resolution times, higher operational costs, and inconsistent customer experiences.

AmEx OneAgent is an AI-powered customer servicing platform that autonomously understands customer requests, verifies identity, applies company policies, executes appropriate actions, and maintains complete audit logs while keeping humans in control for high-risk cases.

## MVP Features

1️⃣ Secure Customer Login
Customer logs in.
Identity is verified.
2️⃣ AI Customer Chat

Customer types:

"I lost my card in Singapore."

AI understands the request.

3️⃣ Lost Card Workflow

AI will automatically:

Verify identity
Block the card
Check for fraud
Create a virtual card
Order a replacement card
Notify the customer

This is our main demo.

4️⃣ Fraud Detection

AI checks:

Recent transactions
Unusual location
Spending pattern

Then decides if fraud is likely.

5️⃣ Virtual Card

Instead of waiting days,

AI instantly issues a temporary digital card.

6️⃣ Admin Dashboard

Manager can see:

AI Resolution Rate
Total Requests
Fraud Cases
Average Resolution Time
Customer Satisfaction

## Technology Stack

### Frontend
- React.js
- Tailwind CSS
- React Router
- Recharts

### Backend
- FastAPI
- Python

### Database
- PostgreSQL

### AI
- Google Gemini API

### Multi-Agent Framework
- LangGraph

### Authentication
- JWT Authentication

### Deployment
- Frontend: Vercel
- Backend: Render

## Lost Card Workflow

Step 1: Customer logs into the application.

Step 2: Customer types:
"I lost my card in Singapore."

Step 3: AI detects the intent as "Lost Card".

Step 4: AI verifies customer identity using OTP.

Step 5: AI checks recent transactions for suspicious activity.

Step 6: AI blocks the physical card immediately.

Step 7: AI generates a temporary virtual card.

Step 8: AI orders a replacement physical card.

Step 9: AI sends confirmation through email and SMS.

Step 10: AI stores all actions in the audit log.

Step 11: Customer sees "Issue Successfully Resolved."

# Flow Diagram
Customer
    │
    ▼
Login
    │
    ▼
AI Chat
    │
    ▼
Lost Card Detected
    │
    ▼
OTP Verification
    │
    ▼
Fraud Analysis
    │
    ▼
Block Card
    │
    ▼
Generate Virtual Card
    │
    ▼
Order Replacement
    │
    ▼
Notify Customer
    │
    ▼
Audit Log
    │
    ▼
Success Screen

## Application Screens

1. Login Screen
2. Customer Dashboard
3. AI Chat Screen
4. OTP Verification Screen
5. Resolution Screen
6. Admin Dashboard
