# API Contracts - Aakriti Jaketia Portfolio

## Backend Implementation Plan

### 1. Database Models

#### Contact Submission
```javascript
{
  _id: ObjectId,
  name: String (required),
  email: String (required, validated),
  subject: String (required),
  message: String (required),
  timestamp: Date (auto-generated),
  status: String (default: 'new'), // 'new', 'read', 'replied'
  ipAddress: String (for security),
  userAgent: String (for analytics)
}
```

#### Portfolio Analytics (optional)
```javascript
{
  _id: ObjectId,
  event: String, // 'page_visit', 'section_view', 'resume_download', 'contact_form_submit'
  timestamp: Date,
  metadata: Object,
  ipAddress: String
}
```

### 2. API Endpoints

#### Contact Form API
- **POST /api/contact**
  - Purpose: Submit contact form
  - Request Body: `{ name, email, subject, message }`
  - Response: `{ success: true, message: "Thank you for your message!" }`
  - Validation: Email format, required fields, rate limiting
  - Error Handling: 400 for validation errors, 429 for rate limiting

#### Resume Download API  
- **GET /api/resume/download**
  - Purpose: Serve resume PDF and track downloads
  - Response: PDF file stream
  - Headers: Content-Type, Content-Disposition
  - Analytics: Track download count and user info

#### Portfolio Analytics API
- **POST /api/analytics/track**
  - Purpose: Track user interactions (optional)
  - Request Body: `{ event, metadata }`
  - Response: `{ success: true }`

#### Contact Messages Management (Admin - Optional)
- **GET /api/admin/contacts**
  - Purpose: List all contact submissions
  - Response: Array of contact messages
  - Auth: Basic admin authentication

### 3. Frontend Integration Changes

#### Contact Form (`Contact.jsx`)
- Replace mock submission with actual API call to `/api/contact`
- Add proper error handling and loading states
- Implement form validation feedback
- Add success/error toast notifications

#### Resume Download (`Header.jsx`, `Contact.jsx`)
- Replace mock download with actual API call to `/api/resume/download`
- Add download tracking
- Handle download errors gracefully

#### Mock Data Removal
- Remove `mock.js` imports for dynamic data
- Keep static portfolio content (skills, projects, certifications, etc.) as they don't need backend
- Contact form data will be handled by backend

### 4. Security & Validation
- CORS configuration for frontend domain
- Rate limiting for contact form (max 5 submissions per IP per hour)
- Email validation using regex and email-validator
- Sanitize input data to prevent XSS
- Basic spam protection (honeypot field)

### 5. Error Handling
- Graceful degradation if backend is unavailable
- User-friendly error messages
- Proper HTTP status codes
- Logging for debugging

### 6. File Structure Changes
```
/app/backend/
├── models/
│   ├── contact.py
│   └── analytics.py
├── routes/
│   ├── contact.py
│   ├── resume.py
│   └── analytics.py
├── middleware/
│   ├── rate_limiter.py
│   └── validation.py
├── static/
│   └── resume/
│       └── Aakriti_Jaketia_Resume.pdf
└── server.py (updated)
```

### 7. Environment Variables
```
# Already configured
MONGO_URL=...
DB_NAME=...

# New additions
RATE_LIMIT_ENABLED=true
ADMIN_EMAIL=aakritijaketia.9@gmail.com
MAX_CONTACT_SUBMISSIONS_PER_HOUR=5
```

This contracts file serves as the blueprint for seamless backend integration while maintaining the existing frontend functionality.