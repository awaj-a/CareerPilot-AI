
from sqlalchemy import Column, Integer, String, DateTime, JSON, Boolean, ForeignKey, Text
from sqlalchemy.sql import func

from database import Base


class User(Base):
    __tablename__ = "users"

    # Basic user information
    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String(100), nullable=False)
    email = Column(String(255), unique=True, index=True, nullable=False)
    college = Column(String(255), nullable=False)
    degree = Column(String(50), nullable=False)
    current_year = Column(String(30), nullable=False)

    # User skills
    skills = Column(JSON, nullable=False, default=list)

    # Authentication
    password_hash = Column(String(255), nullable=True)
    is_verified = Column(Boolean, nullable=False, default=False)

    # Email OTP verification
    email_otp_hash = Column(String(255), nullable=True)
    email_otp_expires_at = Column(DateTime(timezone=True), nullable=True)
    email_otp_attempts = Column(Integer, nullable=False, default=0)
    email_otp_sent_at = Column(DateTime(timezone=True), nullable=True)
    password_reset_token_hash = Column(String(64), nullable=True)
    password_reset_expires_at = Column(DateTime(timezone=True), nullable=True)

    # Account creation timestamp
    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )

class ResumeAnalysis(Base):
    __tablename__ = "resume_analyses"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    filename = Column(String(255), nullable=False)
    resume_score = Column(Integer, nullable=False)
    analysis = Column(JSON, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class JobMatch(Base):
    __tablename__ = "job_matches"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    filename = Column(String(255), nullable=False)
    job_description = Column(Text, nullable=False)
    match_percentage = Column(Integer, nullable=False)
    analysis = Column(JSON, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

class InterviewSession(Base):
    __tablename__ = "interview_sessions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)

    target_role = Column(String(100), nullable=False)
    difficulty = Column(String(30), nullable=False)

    questions = Column(JSON, nullable=False)
    answers = Column(JSON, nullable=True)
    feedback = Column(JSON, nullable=True)

    overall_score = Column(Integer, nullable=True)

    created_at = Column(
        DateTime(timezone=True),
        server_default=func.now()
    )