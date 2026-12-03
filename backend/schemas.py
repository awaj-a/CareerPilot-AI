
from pydantic import BaseModel, EmailStr, ConfigDict, Field
from typing import List

class UserCreate(BaseModel):
    full_name: str
    email: EmailStr
    college: str
    degree: str
    current_year: str
    skills: List[str]
    
# Registration request
class UserRegister(BaseModel):
    full_name: str = Field(min_length=2, max_length=100)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    college: str = Field(min_length=2, max_length=255)
    degree: str
    current_year: str
    skills: List[str]


# Login request
class UserLogin(BaseModel):
    email: EmailStr
    password: str


# OTP verification request
class OTPVerify(BaseModel):
    email: EmailStr
    otp: str = Field(pattern=r"^\d{6}$")


# Resend OTP request
class OTPResend(BaseModel):
    email: EmailStr


# Public user profile response
class UserResponse(BaseModel):
    id: int
    full_name: str
    email: EmailStr
    college: str
    degree: str
    current_year: str
    skills: List[str]
    is_verified: bool

    model_config = ConfigDict(from_attributes=True)

class UserProfileUpdate(BaseModel):
    full_name: str
    college: str
    degree: str
    current_year: str
    skills: list[str]

# Authentication response
class AuthResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

class ForgotPasswordRequest(BaseModel):
    email: EmailStr


class ResetPasswordRequest(BaseModel):
    token: str
    new_password: str = Field(min_length=8, max_length=128)

class InterviewGenerateRequest(BaseModel):
    target_role: str
    difficulty: str


class InterviewSubmitRequest(BaseModel):
    answers: list[str]