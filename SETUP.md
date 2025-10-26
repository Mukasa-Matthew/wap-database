# SSAAS Backend Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
cd C:\Users\Core i7\Desktop\ssaas\backend
npm install
```

### 2. Set Up PostgreSQL Database

Install PostgreSQL and create the database:
```sql
CREATE DATABASE ssaas_db;
```

### 3. Configure Environment
Edit `.env` file with your database credentials:
```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ssaas_db
DB_USER=postgres
DB_PASSWORD=your_password
JWT_SECRET=your-secret-key
```

### 4. Initialize Database
```bash
node config/initDb.js
```

This will create all necessary tables:
- users
- files
- sessions
- security_logs

### 5. Start Server
```bash
npm run dev  # Development mode with hot reload
```

Server will run on `http://localhost:3000`

## API Endpoints

### Health Check
```
GET http://localhost:3000/health
```

### Authentication
```
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
POST /api/auth/logout
```

### Users
```
GET  /api/users/profile
PUT  /api/users/profile
PUT  /api/users/password
PUT  /api/users/preferences
```

### Files
```
GET    /api/files
POST   /api/files/upload
DELETE /api/files/:id
GET    /api/files/stats
```

### Security
```
GET    /api/security/sessions
DELETE /api/security/sessions/:id
GET    /api/security/logs
PUT    /api/security/2fa
PUT    /api/security/biometric
```

## Testing the API

### Register a User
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

### Get Files (requires token)
```bash
curl -X GET http://localhost:3000/api/files \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## Database Schema

### Users Table
- Stores user information and preferences
- Supports two-factor and biometric authentication
- Tracks themes, languages, and timezones

### Files Table
- Stores file metadata
- Links files to users
- Tracks file types and sizes
- Supports encryption flag

### Sessions Table
- Manages active user sessions
- Tracks device information
- Enables session termination
- Auto-expires old sessions

### Security Logs Table
- Logs all security actions
- Tracks login/logout events
- Records IP addresses
- Monitors user activity

## Features

✅ User Registration & Authentication  
✅ JWT-based Session Management  
✅ File Upload & Management  
✅ Profile Management  
✅ Security Features (2FA, Biometric)  
✅ Session Management  
✅ Security Logging  
✅ Storage Statistics  
✅ Rate Limiting  
✅ Security Headers  
✅ Password Hashing (bcrypt)  

## Security Measures

- **Helmet** - Security headers
- **Rate Limiting** - Prevent abuse
- **JWT Authentication** - Secure tokens
- **Password Hashing** - bcrypt with salt rounds
- **SQL Injection Prevention** - Parameterized queries
- **CORS** - Cross-origin protection
- **Session Management** - Track active sessions
- **Security Logging** - Audit trail

