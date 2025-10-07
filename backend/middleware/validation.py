import re
from fastapi import HTTPException
from typing import Any

def sanitize_string(text: str) -> str:
    """Basic string sanitization to prevent XSS"""
    if not text:
        return ""
    
    # Remove potential script tags and dangerous characters
    text = re.sub(r'<script[^>]*>.*?</script>', '', text, flags=re.IGNORECASE | re.DOTALL)
    text = re.sub(r'<[^>]+>', '', text)  # Remove HTML tags
    text = text.replace('<', '&lt;').replace('>', '&gt;')
    text = text.strip()
    
    return text

def validate_email_format(email: str) -> bool:
    """Additional email validation"""
    email_pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return re.match(email_pattern, email) is not None

def validate_contact_submission(data: dict) -> dict:
    """Validate and sanitize contact form submission"""
    if not data:
        raise HTTPException(status_code=400, detail="No data provided")
    
    # Required fields
    required_fields = ['name', 'email', 'subject', 'message']
    for field in required_fields:
        if field not in data or not data[field]:
            raise HTTPException(status_code=400, detail=f"Field '{field}' is required")
    
    # Sanitize strings
    sanitized_data = {}
    for key, value in data.items():
        if isinstance(value, str):
            sanitized_data[key] = sanitize_string(value)
        else:
            sanitized_data[key] = value
    
    # Validate email format (additional check)
    if not validate_email_format(sanitized_data['email']):
        raise HTTPException(status_code=400, detail="Invalid email format")
    
    # Length validations
    if len(sanitized_data['name']) < 2 or len(sanitized_data['name']) > 100:
        raise HTTPException(status_code=400, detail="Name must be between 2 and 100 characters")
    
    if len(sanitized_data['subject']) < 5 or len(sanitized_data['subject']) > 200:
        raise HTTPException(status_code=400, detail="Subject must be between 5 and 200 characters")
    
    if len(sanitized_data['message']) < 10 or len(sanitized_data['message']) > 2000:
        raise HTTPException(status_code=400, detail="Message must be between 10 and 2000 characters")
    
    return sanitized_data