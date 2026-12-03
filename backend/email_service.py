
import os
import smtplib
from email.message import EmailMessage
from dotenv import load_dotenv

load_dotenv()


def send_password_reset_email(to_email: str, reset_link: str):
    sender_email = os.getenv("EMAIL_ADDRESS")
    app_password = os.getenv("EMAIL_APP_PASSWORD")

    if not sender_email or not app_password:
        raise ValueError("Email credentials are missing from .env")

    message = EmailMessage()
    message["Subject"] = "Reset your CareerPilot AI password"
    message["From"] = sender_email
    message["To"] = to_email

    message.set_content(
        f"""Hello,

We received a request to reset your CareerPilot AI password.

Click the link below to reset it:
{reset_link}

This link will expire in 15 minutes.

If you did not request this, you can ignore this email.

CareerPilot AI Team
"""
    )

    with smtplib.SMTP("smtp.gmail.com", 587) as server:
        server.starttls()
        server.login(sender_email, app_password)
        server.send_message(message)
