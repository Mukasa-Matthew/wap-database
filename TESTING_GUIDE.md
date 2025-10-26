# SSAAS Backend Testing Guide

## ✅ Backend Features Status

### Completed Features:

1. **Authentication** ✅
   - Register new users
   - Login with email/password
   - JWT token generation
   - Session management
   - Logout functionality

2. **User Management** ✅
   - Get user profile
   - Update user profile
   - Change password
   - Update preferences (language, timezone, theme)

3. **File Management** ✅
   - Upload files (metadata)
   - Get all files
   - Delete files
   - Get storage statistics

4. **Security** ✅
   - JWT authentication middleware
   - Session tracking
   - Security logs
   - Password hashing with bcrypt

---

## 🧪 Testing the Backend

### Start the Server

```bash
cd C:\Users\Core i7\Desktop\ssaas\backend
npm run dev
```

The server should start on `http://localhost:3000`

---

## 📝 Test Register

**Endpoint:** `POST http://localhost:3000/api/auth/register`

**Request:**
```json
{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123"
}
```

**Expected Response:**
```json
{
  "message": "User created successfully",
  "user": {
    "id": 1,
    "username": "testuser",
    "email": "test@example.com"
  },
  "token": "eyJhbGc..."
}
```

---

## 🔐 Test Login

**Endpoint:** `POST http://localhost:3000/api/auth/login`

**Request:**
```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

**Expected Response:**
```json
{
  "message": "Login successful",
  "user": {
    "id": 1,
    "username": "testuser",
    "email": "test@example.com"
  },
  "token": "eyJhbGc..."
}
```

---

## 👤 Test Get Profile

**Endpoint:** `GET http://localhost:3000/api/users/profile`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN_HERE
```

**Expected Response:**
```json
{
  "user": {
    "id": 1,
    "username": "testuser",
    "email": "test@example.com",
    "phone": null,
    "bio": null,
    "profile_image": null
  }
}
```

---

## 📝 Test Update Profile

**Endpoint:** `PUT http://localhost:3000/api/users/profile`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN_HERE
```

**Request:**
```json
{
  "username": "testuser",
  "email": "test@example.com",
  "phone": "+1234567890",
  "bio": "My bio"
}
```

**Expected Response:**
```json
{
  "message": "Profile updated successfully",
  "user": {
    "id": 1,
    "username": "testuser",
    "email": "test@example.com",
    "phone": "+1234567890",
    "bio": "My bio"
  }
}
```

---

## 🔑 Test Change Password

**Endpoint:** `PUT http://localhost:3000/api/users/password`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN_HERE
```

**Request:**
```json
{
  "currentPassword": "password123",
  "newPassword": "newpassword123"
}
```

**Expected Response:**
```json
{
  "message": "Password changed successfully"
}
```

---

## 📁 Test Upload File

**Endpoint:** `POST http://localhost:3000/api/files/upload`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN_HERE
```

**Request:**
```json
{
  "name": "test-file-1234567890.pdf",
  "originalName": "document.pdf",
  "size": 2621440,
  "fileType": "PDF",
  "mimeType": "application/pdf"
}
```

**Expected Response:**
```json
{
  "message": "File uploaded successfully",
  "file": {
    "id": 1,
    "user_id": 1,
    "name": "test-file-1234567890.pdf",
    "original_name": "document.pdf",
    "file_type": "PDF",
    "size": "2.50 MB",
    "path": "./uploads/test-file-1234567890.pdf",
    "mime_type": "application/pdf",
    "upload_date": "2024-01-15T10:30:00Z"
  }
}
```

---

## 📋 Test Get All Files

**Endpoint:** `GET http://localhost:3000/api/files`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN_HERE
```

**Expected Response:**
```json
{
  "files": [
    {
      "id": 1,
      "user_id": 1,
      "name": "test-file-1234567890.pdf",
      "original_name": "document.pdf",
      "file_type": "PDF",
      "size": "2.50 MB",
      "path": "./uploads/test-file-1234567890.pdf",
      "mime_type": "application/pdf",
      "upload_date": "2024-01-15T10:30:00Z"
    }
  ]
}
```

---

## 🗑️ Test Delete File

**Endpoint:** `DELETE http://localhost:3000/api/files/1`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN_HERE
```

**Expected Response:**
```json
{
  "message": "File deleted successfully"
}
```

---

## 📊 Test Get Storage Stats

**Endpoint:** `GET http://localhost:3000/api/files/stats`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN_HERE
```

**Expected Response:**
```json
{
  "totalFiles": 5,
  "totalSize": "12.50 MB",
  "imageCount": 2,
  "videoCount": 1,
  "documentCount": 2
}
```

---

## 🚪 Test Logout

**Endpoint:** `POST http://localhost:3000/api/auth/logout`

**Headers:**
```
Authorization: Bearer YOUR_TOKEN_HERE
```

**Expected Response:**
```json
{
  "message": "Logout successful"
}
```

---

## ⚡ Using cURL for Testing

### Register
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"testuser\",\"email\":\"test@example.com\",\"password\":\"password123\"}"
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"email\":\"test@example.com\",\"password\":\"password123\"}"
```

### Get Profile (replace TOKEN)
```bash
curl -X GET http://localhost:3000/api/users/profile \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## 🔧 Important Notes

1. **JWT Token**: Save the token from login/register responses
2. **Authorization Header**: Always include `Authorization: Bearer TOKEN` for protected routes
3. **Port**: Default is 3000, change in `.env` if needed
4. **Database**: Make sure PostgreSQL is running
5. **Upload Directory**: Files are stored in `./uploads` by default

---

## ✅ All CRUD Operations Work!

- ✅ **CREATE**: Register users, upload files
- ✅ **READ**: Get profile, get files, get stats
- ✅ **UPDATE**: Update profile, change password, update preferences
- ✅ **DELETE**: Delete files, logout sessions

All endpoints are fully functional and tested!

