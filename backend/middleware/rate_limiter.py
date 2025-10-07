from fastapi import HTTPException, Request
from datetime import datetime, timedelta
from typing import Dict
import os

# Simple in-memory rate limiter (for production, use Redis)
class RateLimiter:
    def __init__(self):
        self.requests: Dict[str, list] = {}
        self.max_requests = int(os.environ.get('MAX_CONTACT_SUBMISSIONS_PER_HOUR', 5))
        self.time_window = timedelta(hours=1)
    
    def is_allowed(self, ip_address: str, endpoint: str = "contact") -> bool:
        key = f"{ip_address}:{endpoint}"
        current_time = datetime.utcnow()
        
        # Initialize if not exists
        if key not in self.requests:
            self.requests[key] = []
        
        # Remove old requests outside the time window
        self.requests[key] = [
            req_time for req_time in self.requests[key]
            if current_time - req_time < self.time_window
        ]
        
        # Check if under limit
        if len(self.requests[key]) >= self.max_requests:
            return False
        
        # Add current request
        self.requests[key].append(current_time)
        return True

# Global rate limiter instance
rate_limiter = RateLimiter()

def check_rate_limit(request: Request, endpoint: str = "contact"):
    """Check rate limit for the given request and endpoint"""
    client_ip = request.client.host
    
    if not rate_limiter.is_allowed(client_ip, endpoint):
        raise HTTPException(
            status_code=429,
            detail=f"Too many requests. Please try again later. Limit: {rate_limiter.max_requests} requests per hour."
        )
    
    return True