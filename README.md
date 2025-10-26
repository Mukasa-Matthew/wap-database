# SSAAS Backend API

Cloud Storage Backend API built with Node.js, Express, and PostgreSQL.

## 🚀 Features

- User authentication with JWT
- File upload and management
- Email notifications (Nodemailer)
- Security features (2FA, session management)
- RESTful API architecture
- PostgreSQL database

## 📋 Prerequisites

- Node.js (v18+)
- PostgreSQL (v12+)
- NPM or Yarn

## 🔧 Installation

```bash
npm install
```

## ⚙️ Configuration

Create a `.env` file with the following variables:

```env
PORT=3444
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ssaas_db
DB_USER=postgres
DB_PASSWORD=your_password_here

JWT_SECRET=your_jwt_secret
JWT_EXPIRE=7d
BCRYPT_ROUNDS=10

MAX_FILE_SIZE=1073741824
UPLOAD_DIR=./uploads

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

## 🗄️ Database Setup

Initialize the database:

```bash
node config/initDb.js
```

## 🏃 Running the Server

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

Server runs on: `http://localhost:3444`

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout

### User Management
- `GET /api/users/profile` - Get user profile
- `PUT /api/users/profile` - Update profile
- `PUT /api/users/password` - Change password
- `PUT /api/users/preferences` - Update preferences

### File Management
- `GET /api/files` - Get all files
- `POST /api/files/upload` - Upload file
- `DELETE /api/files/:id` - Delete file
- `GET /api/files/stats` - Storage statistics

### Security
- `PUT /api/security/2fa/toggle` - Toggle 2FA
- `GET /api/security/sessions` - Get active sessions
- `DELETE /api/security/sessions/:id` - Terminate session

## 🧪 Testing

Health check:

```bash
curl http://localhost:3444/health
```

## 📦 Dependencies

- express
- pg (PostgreSQL)
- jsonwebtoken
- bcrypt
- nodemailer
- cors
- helmet
- express-rate-limit

## 🔒 Security Features

- JWT authentication
- Password hashing (bcrypt)
- Rate limiting
- Helmet security headers
- CORS protection
- Session management

## 📝 License

ISC
