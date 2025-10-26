# SSAAS Backend API Documentation

## Base URL
```
http://localhost:3000
```

## Authentication
Most endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## Authentication Endpoints

### Register User
**POST** `/api/auth/register`

**Request:**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "User created successfully",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Login
**POST** `/api/auth/login`

**Request:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "Login successful",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com"
  },
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Get Current User
**GET** `/api/auth/me`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "bio": "Developer",
    "profile_image": null,
    "theme": "light",
    "language": "en",
    "timezone": "UTC+00:00"
  }
}
```

---

### Logout
**POST** `/api/auth/logout`

**Headers:**
```
Authorization: Bearer YOUR_JWT_TOKEN
```

**Response:**
```json
{
  "message": "Logout successful"
}
```

---

## User Management Endpoints

### Get Profile
**GET** `/api/users/profile`

**Response:**
```json
{
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "bio": "Developer",
    "profile_image": null
  }
}
```

---

### Update Profile
**PUT** `/api/users/profile`

**Request:**
```json
{
  "username": "john_doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "bio": "Full Stack Developer"
}
```

**Response:**
```json
{
  "message": "Profile updated successfully",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "bio": "Full Stack Developer"
  }
}
```

---

### Change Password
**PUT** `/api/users/password`

**Request:**
```json
{
  "currentPassword": "oldpassword123",
  "newPassword": "newpassword123"
}
```

**Response:**
```json
{
  "message": "Password changed successfully"
}
```

---

### Update Preferences
**PUT** `/api/users/preferences`

**Request:**
```json
{
  "language": "en",
  "timezone": "UTC-05:00",
  "theme": "dark"
}
```

**Response:**
```json
{
  "message": "Preferences updated successfully"
}
```

---

## File Management Endpoints

### Get All Files
**GET** `/api/files`

**Response:**
```json
{
  "files": [
    {
      "id": 1,
      "user_id": 1,
      "name": "document.pdf",
      "original_name": "My Document.pdf",
      "file_type": "PDF",
      "size": "2.5 MB",
      "path": "./uploads/document.pdf",
      "mime_type": "application/pdf",
      "upload_date": "2024-01-15T10:30:00Z"
    }
  ]
}
```

---

### Upload File
**POST** `/api/files/upload`

**Request:**
```json
{
  "name": "document.pdf",
  "originalName": "My Document.pdf",
  "size": 2621440,
  "fileType": "PDF",
  "mimeType": "application/pdf"
}
```

**Response:**
```json
{
  "message": "File uploaded successfully",
  "file": {
    "id": 1,
    "name": "document.pdf",
    "size": "2.5 MB",
    "upload_date": "2024-01-15T10:30:00Z"
  }
}
```

---

### Delete File
**DELETE** `/api/files/:id`

**Response:**
```json
{
  "message": "File deleted successfully"
}
```

---

### Get Storage Statistics
**GET** `/api/files/stats`

**Response:**
```json
{
  "totalFiles": 155,
  "totalSize": "12.5 GB",
  "imageCount": 45,
  "videoCount": 28,
  "documentCount": 82
}
```

---

## Security Endpoints

### Get Active Sessions
**GET** `/api/security/sessions`

**Response:**
```json
{
  "sessions": [
    {
      "id": 1,
      "device_info": "Chrome on Windows",
      "ip_address": "192.168.1.1",
      "created_at": "2024-01-15T08:00:00Z",
      "expires_at": "2024-01-22T08:00:00Z",
      "is_active": true
    }
  ]
}
```

---

### Terminate Session
**DELETE** `/api/security/sessions/:id`

**Response:**
```json
{
  "message": "Session terminated"
}
```

---

### Get Security Logs
**GET** `/api/security/logs?limit=50`

**Response:**
```json
{
  "logs": [
    {
      "action": "login",
      "details": "User logged in successfully",
      "ip_address": "192.168.1.1",
      "created_at": "2024-01-15T08:00:00Z"
    }
  ]
}
```

---

### Toggle 2FA
**PUT** `/api/security/2fa`

**Request:**
```json
{
  "enabled": true
}
```

**Response:**
```json
{
  "message": "Two-factor authentication enabled"
}
```

---

### Toggle Biometric
**PUT** `/api/security/biometric`

**Request:**
```json
{
  "enabled": true
}
```

**Response:**
```json
{
  "message": "Biometric authentication enabled"
}
```

---

## Health Check

### Check Server Status
**GET** `/health`

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-15T10:30:00Z",
  "uptime": 3600
}
```

---

## Error Responses

All endpoints may return these error responses:

**400 Bad Request:**
```json
{
  "error": "Validation error message"
}
```

**401 Unauthorized:**
```json
{
  "error": "Access token required"
}
```

**403 Forbidden:**
```json
{
  "error": "Invalid or expired token"
}
```

**404 Not Found:**
```json
{
  "error": "Resource not found"
}
```

**500 Internal Server Error:**
```json
{
  "error": "Internal server error"
}
```

---

## Rate Limiting

API endpoints are rate-limited to 100 requests per 15 minutes per IP address.

**Rate Limit Exceeded:**
```json
{
  "error": "Too many requests from this IP, please try again later."
}
```

---

## Testing with cURL

### Register User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"testuser","email":"test@example.com","password":"password123"}'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'
```

### Get Profile (replace TOKEN)
```bash
curl -X GET http://localhost:3000/api/users/profile \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

---

## Security Notes

- All passwords are hashed using bcrypt
- JWT tokens expire after 7 days
- Sessions are tracked and can be terminated
- All security actions are logged
- SQL injection is prevented using parameterized queries
- Rate limiting prevents abuse
- Helmet provides security headers
- CORS is enabled for cross-origin requests

