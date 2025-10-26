# Email Setup Guide

## ✅ Welcome Emails Are Now Configured!

Nodemailer is integrated to send welcome emails when users register.

---

## 🔧 Setting Up Email (Choose One)

### Option 1: Gmail (Recommended)

1. **Create a `.env` file** in the backend folder:
```env
PORT=3000
NODE_ENV=development
DB_HOST=localhost
DB_PORT=5432
DB_NAME=ssaas_db
DB_USER=postgres
DB_PASSWORD=your_strong_password_here
JWT_SECRET=ssaas-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
BCRYPT_ROUNDS=10
MAX_FILE_SIZE=1073741824
UPLOAD_DIR=./uploads

# Gmail SMTP Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-specific-password

# Server now runs on port 3444 (not 3000)
```

2. **Enable 2-Step Verification** on your Gmail account:
   - Go to https://myaccount.google.com/security
   - Enable "2-Step Verification"

3. **Generate App Password**:
   - Go to https://myaccount.google.com/apppasswords
   - Generate a password for "Mail"
   - Use this 16-character password in `SMTP_PASS`

---

### Option 2: Outlook/Hotmail

```env
SMTP_HOST=smtp.live.com
SMTP_PORT=587
SMTP_USER=your-email@outlook.com
SMTP_PASS=your-password
```

---

### Option 3: Yahoo

```env
SMTP_HOST=smtp.mail.yahoo.com
SMTP_PORT=587
SMTP_USER=your-email@yahoo.com
SMTP_PASS=your-password
```

---

### Option 4: Custom SMTP Server

```env
SMTP_HOST=your.smtp.server.com
SMTP_PORT=587
SMTP_USER=your-username
SMTP_PASS=your-password
```

---

## 📧 Email Content

The welcome email includes:

✅ **Welcome Message** - Personal greeting  
✅ **Getting Started Guide** - How to use SSAAS  
✅ **Security Tips** - How to keep account safe  
✅ **Features Overview** - What you can do  
✅ **Pro Tips** - Best practices  
✅ **Stylish HTML Design** - Modern, responsive email  

---

## 🧪 Testing

1. **Start the server:**
```bash
cd C:\Users\Core i7\Desktop\ssaas\backend
npm run dev
```

2. **Register a new user** (via frontend or API)

3. **Check the console** for:
```
✅ Welcome email sent to user@example.com
```

4. **Check the email inbox** for the welcome email!

---

## ⚠️ Important Notes

- **Email is sent asynchronously** - Registration won't fail if email fails
- **Check server logs** to see email status
- **Gmail App Passwords** are required for security
- **Spam folder** - Check spam if email doesn't arrive
- **Production** - Use proper email service (SendGrid, AWS SES, etc.)

---

## 🎉 That's It!

When users register, they'll automatically receive a beautiful welcome email with:
- Welcome message
- Getting started guide
- Security tips
- App usage instructions
- Pro tips

No code changes needed - just configure your SMTP settings in `.env`!

---

## 📝 Quick Start

1. Create `.env` file
2. Add your email credentials
3. Restart server
4. Register a new user
5. Check email inbox! 🎉

