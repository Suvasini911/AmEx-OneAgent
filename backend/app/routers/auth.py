from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()


class LoginRequest(BaseModel):
    email: str
    password: str


@router.post("/login")
def login(data: LoginRequest):

    if (
        data.email == "demo@amex.com"
        and data.password == "123456"
    ):
        return {
            "success": True,
            "message": "Login Successful",
            "user": {
                "name": "John Doe",
                "email": data.email
            }
        }

    return {
        "success": False,
        "message": "Invalid Email or Password"
    }