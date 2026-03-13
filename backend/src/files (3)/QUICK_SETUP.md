# 🚀 Quick Setup Guide

## Step 1: Install Dependencies

```bash
npm install express mongoose bcryptjs jsonwebtoken dotenv cors nodemailer
```

## Step 2: Update Your Files

Replace these files in your backend:

1. **models/User.js** - Updated with email verification fields
2. **controllers/authController.js** - Complete authentication with email
3. **routes/authRoute.js** - New routes for verification and password reset
4. **lib/env.js** - Added email configuration
5. **lib/emailService.js** - NEW file for sending emails

## Step 3: Configure .env File

Create or update your `.env` file:

```env
PORT=5000
NODE_ENV=development
DB_URL=mongodb://localhost:27017/your_database
CLIENT_URL=http://localhost:5173
JWT_SECRET=your_super_secret_key_at_least_32_characters_long

# For Gmail (Development)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASSWORD=your-gmail-app-password

APP_NAME=Your App Name
```

### How to Get Gmail App Password:

1. Go to your Google Account
2. Security → 2-Step Verification (enable if not enabled)
3. App Passwords → Generate new
4. Select "Mail" and your device
5. Copy the 16-character password
6. Use this in `EMAIL_PASSWORD`

## Step 4: Test the System

### 1. Start Your Server
```bash
npm run dev
```

### 2. Test Registration
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123"
  }'
```

**Expected Response:**
```json
{
  "message": "✅ Registration successful! Please check your email...",
  "requiresVerification": true
}
```

### 3. Check Your Email
- Open the email
- Click the verification link
- You should see success message

### 4. Try to Login (Before Verification)
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

**Expected Response:**
```json
{
  "message": "❌ Please verify your email before logging in",
  "requiresVerification": true
}
```

### 5. Login After Verification
After clicking verification link, try login again - it should work!

## Step 5: Frontend Integration

Use the example components in `frontend-examples.jsx` to create:

1. **Register Page** - `/register`
2. **Login Page** - `/login`
3. **Check Email Page** - `/check-email`
4. **Verify Email Page** - `/verify-email?token=...`
5. **Forgot Password Page** - `/forgot-password`
6. **Reset Password Page** - `/reset-password?token=...`

### React Router Setup Example:
```jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/check-email" element={<CheckEmail />} />
        <Route path="/verify-email" element={<VerifyEmail />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  );
}
```

## Key Security Features ✅

1. **Password Never Exposed**
   - `select: false` in User schema
   - `.select('-password')` in queries
   - Custom `toJSON()` method removes sensitive fields

2. **Email Verification Required**
   - Users must verify email before login
   - 24-hour expiration on verification tokens
   - Tokens are hashed before storage

3. **Secure Password Reset**
   - 1-hour expiration on reset tokens
   - Tokens are single-use
   - Hashed token storage

4. **JWT Authentication**
   - 7-day token expiration
   - Secure token generation
   - Protected route middleware

## Common Issues & Solutions

### ❌ Email Not Sending

**Problem:** Emails aren't being delivered

**Solution:**
1. Check Gmail App Password is correct (16 characters, no spaces)
2. Verify 2FA is enabled on Google Account
3. Check spam/junk folder
4. Try with a different email service (SendGrid, etc.)

### ❌ Token Verification Failed

**Problem:** Email verification link doesn't work

**Solution:**
1. Check if token has expired (24 hours)
2. Verify CLIENT_URL in .env matches your frontend URL
3. Make sure token parameter is being passed correctly

### ❌ Cannot Login After Verification

**Problem:** Still getting "verify email" error

**Solution:**
1. Check database - `isEmailVerified` should be `true`
2. Try clearing browser cache/cookies
3. Verify JWT_SECRET is set correctly

## Production Deployment Checklist

Before deploying to production:

- [ ] Change `NODE_ENV` to `production`
- [ ] Use strong `JWT_SECRET` (min 32 characters)
- [ ] Switch to production email service (SendGrid/AWS SES)
- [ ] Update `CLIENT_URL` to production domain
- [ ] Enable HTTPS
- [ ] Set secure cookie settings
- [ ] Add rate limiting
- [ ] Enable MongoDB authentication
- [ ] Never commit `.env` file

## What Changed from Original?

### ✅ Added to User Model:
- `isEmailVerified` - boolean flag
- `emailVerificationToken` - hashed token
- `emailVerificationExpires` - token expiry date
- `passwordResetToken` - for password reset
- `passwordResetExpires` - reset token expiry
- `lastLogin` - track login times
- Password `select: false` - never return in queries

### ✅ New Authentication Features:
- Email verification on registration
- Resend verification email
- Forgot password
- Reset password
- Change password (for logged-in users)
- Welcome email after verification

### ✅ Enhanced Security:
- Passwords never in API responses
- Token hashing with SHA256
- Token expiration handling
- Email verification required before login
- Secure password reset flow

## Need Help?

- Check the full README.md for detailed documentation
- Review frontend-examples.jsx for UI components
- Test each endpoint using the API examples
- Verify environment variables are set correctly

---

**Remember:** Security is a journey, not a destination. Keep your dependencies updated and follow security best practices!
