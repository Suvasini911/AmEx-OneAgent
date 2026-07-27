from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routers.chat import router as chat_router
from app.routers.auth import router as auth_router
from app.routers.dashboard import router as dashboard_router
from app.routers.admin import router as admin_router
from app.routers.audit import router as audit_router
from app.database import Base, engine

import app.models.user
import app.models.card
import app.models.ticket
import app.models.audit_log

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AmEx OneAgent API",
    version="1.0.0"
)

origins = [
    "http://localhost:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(chat_router, prefix="/api")
app.include_router(auth_router, prefix="/api")
app.include_router(dashboard_router, prefix="/api")
app.include_router(admin_router, prefix="/api")
app.include_router(audit_router, prefix="/api")

@app.get("/")
def home():
    return {
        "message": "Welcome to AmEx OneAgent API 🚀"
    }