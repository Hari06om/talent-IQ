# 🔐 Secure Authentication System with Email Verification

A complete backend authentication system with email verification, password reset, and secure password handling.

## ✨ Features

### 🔒 Security Features
- ✅ **Passwords never exposed** in API responses
- ✅ **Email verification** required before login
- ✅ **Password reset** via secure token
- ✅ **JWT authentication** with 7-day expiry
- ✅ **Bcrypt password hashing**
- ✅ **Secure token generation** using crypto
- ✅ **Protected routes** with middleware

### 📧 Email Features
- ✅ Welcome email after registration
- ✅ Email verification with 24-hour token
- ✅ Password reset email with 1-hour token
- ✅ Resend verification option
- ✅ Beautiful HTML email templates

### 🎯 Additional Features
- ✅ Change password for logged-in users
- ✅ Last login tracking
- ✅ User roles (user/admin)
- ✅ Profile images support

## 📋 Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- Email service (Gmail, SendGrid, AWS SES, or Mailgun)

## 🚀 Installation

### 1. Install Dependencies

```bash
npm install
```

Required packages:
- express
- mongoose
- bcryptjs
- jsonwebtoken
- dotenv
- cors
- nodemailer
- crypto

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
DB_URL=mongodb://localhost:27017/your_database

# Frontend
CLIENT_URL=http://localhost:5173

# JWT
JWT_SECRET=your_super_secret_key_min_32_characters

# Email (Gmail example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-app-password

# App
APP_NAME=Coding Platform
```

### 3. Email Service Setup

#### Option A: Gmail (for Development)

1. Enable 2-Factor Authentication in your Google Account
2. Generate an App Password:
   - Go to Google Account Settings → Security
   - Select "2-Step Verification"
   - Select "App passwords"
   - Generate a password for "Mail"
3. Use this app password in `EMAIL_PASSWORD`

#### Option B: SendGrid (for Production)

```env
EMAIL_HOST=smtp.sendgrid.net
EMAIL_PORT=587
EMAIL_USER=apikey
EMAIL_PASSWORD=your_sendgrid_api_key
```

#### Option C: AWS SES

```env
EMAIL_HOST=email-smtp.us-east-1.amazonaws.com
EMAIL_PORT=587
EMAIL_USER=your_aws_smtp_username
EMAIL_PASSWORD=your_aws_smtp_password
```

### 4. Start the Server

```bash
# Development
npm run dev

# Production
npm start
```

## 📚 API Endpoints

### Public Routes

#### 1. Register
```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "✅ Registration successful! Please check your email to verify your account.",
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "isEmailVerified": false,
    "role": "user"
  },
  "requiresVerification": true
}
```

#### 2. Verify Email
```http
GET /api/auth/verify-email/:token
```

**Response:**
```json
{
  "message": "✅ Email verified successfully!",
  "token": "jwt_token_here",
  "user": { ... }
}
```

#### 3. Resend Verification Email
```http
POST /api/auth/resend-verification
Content-Type: application/json

{
  "email": "john@example.com"
}
```

#### 4. Login
```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "message": "✅ Login successful",
  "token": "jwt_token_here",
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "isEmailVerified": true,
    "role": "user",
    "lastLogin": "2024-02-16T..."
  }
}
```

**Note:** Password is NEVER included in response!

#### 5. Forgot Password
```http
POST /api/auth/forgot-password
Content-Type: application/json

{
  "email": "john@example.com"
}
```

#### 6. Reset Password
```http
POST /api/auth/reset-password/:token
Content-Type: application/json

{
  "password": "newPassword123"
}
```

### Protected Routes (Requires JWT Token)

#### 7. Get Current User
```http
GET /api/auth/me
Authorization: Bearer your_jwt_token
```

#### 8. Change Password
```http
POST /api/auth/change-password
Authorization: Bearer your_jwt_token
Content-Type: application/json

{
  "currentPassword": "oldPassword123",
  "newPassword": "newPassword123"
}
```

## 🔑 Authentication Flow

### Registration Flow
```
1. User submits registration form
2. Server creates user (password hashed automatically)
3. Server generates email verification token
4. Server sends verification email
5. User receives email and clicks verification link
6. Server verifies token and marks email as verified
7. User can now login
```

### Login Flow
```
1. User submits login credentials
2. Server checks if email is verified
3. If verified, server validates password
4. Server generates JWT token
5. Client stores token for future requests
```

### Password Reset Flow
```
1. User requests password reset
2. Server generates reset token
3. Server sends reset email
4. User clicks reset link
5. User submits new password
6. Server updates password and logs user in
```

## 🛡️ Security Best Practices

### Password Security
- ✅ Passwords are hashed with bcrypt (10 salt rounds)
- ✅ Passwords are never stored in plain text
- ✅ Passwords are never returned in API responses
- ✅ Password field has `select: false` in schema

### Token Security
- ✅ JWT tokens expire after 7 days
- ✅ Email verification tokens expire after 24 hours
- ✅ Password reset tokens expire after 1 hour
- ✅ Tokens are hashed before storage using SHA256

### API Security
- ✅ Protected routes require valid JWT
- ✅ CORS enabled for specified origins
- ✅ Input validation on all endpoints
- ✅ Error messages don't leak sensitive info

## 📂 Project Structure

```
backend/
├── server.js                 # Main server file
├── package.json             # Dependencies
├── .env                     # Environment variables (create this)
├── .env.example            # Environment template
├── models/
│   ├── User.js             # User model with security features
│   └── Submission.js       # Submission model
├── controllers/
│   ├── authController.js   # Authentication logic
│   ├── dashboardController.js
│   └── submissionController.js
├── routes/
│   ├── authRoute.js        # Auth endpoints
│   ├── dashboardRoute.js
│   ├── submissionRoute.js
│   └── testRoute.js
├── middleware/
│   └── authMiddleware.js   # JWT verification
└── lib/
    ├── env.js              # Environment config
    ├── db.js               # Database connection
    └── emailService.js     # Email sending functions
```

## 🧪 Testing the API

### Using cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@example.com","password":"password123"}'

# Get current user (replace YOUR_TOKEN)
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Using Postman or Thunder Client

1. Create a new request collection
2. For protected routes, add Authorization header:
   - Type: Bearer Token
   - Token: [Your JWT token from login]

## 🎨 Frontend Integration Example

```javascript
// Register
const register = async (name, email, password) => {
  const response = await fetch('http://localhost:5000/api/auth/register', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, password })
  });
  const data = await response.json();
  
  if (data.requiresVerification) {
    // Show message: "Check your email to verify"
  }
};

// Login
const login = async (email, password) => {
  const response = await fetch('http://localhost:5000/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password })
  });
  const data = await response.json();
  
  if (data.token) {
    localStorage.setItem('token', data.token);
    // Redirect to dashboard
  }
};

// Protected API call
const fetchUserData = async () => {
  const token = localStorage.getItem('token');
  const response = await fetch('http://localhost:5000/api/auth/me', {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  const data = await response.json();
  return data.user;
};
```

## 🐛 Troubleshooting

### Email Not Sending

1. **Gmail Issues:**
   - Enable 2FA and use App Password
   - Check "Less secure app access" (not recommended)
   - Verify EMAIL_USER and EMAIL_PASSWORD

2. **Other Services:**
   - Check API credentials
   - Verify EMAIL_HOST and EMAIL_PORT
   - Check email service logs

### Token Verification Failed

- Token may have expired
- Check JWT_SECRET matches in .env
- Verify token format: `Bearer <token>`

### MongoDB Connection Error

- Verify DB_URL is correct
- Check MongoDB is running
- For Atlas: Check IP whitelist

## 📝 TODO / Future Enhancements

- [ ] Add OAuth (Google, GitHub)
- [ ] Add rate limiting
- [ ] Add account lockout after failed attempts
- [ ] Add session management
- [ ] Add password strength requirements
- [ ] Add email change verification
- [ ] Add two-factor authentication (2FA)
- [ ] Add account deletion with confirmation

## 📄 License

MIT

## 👥 Support

For issues or questions, please contact support or create an issue in the repository.

---

**Note:** Never commit your `.env` file to version control. Always use `.env.example` as a template.
