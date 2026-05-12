# SkillPath AI - Authentication System Documentation

## 🔐 Overview

The authentication system uses:
- **bcrypt** for password hashing
- **JWT (JSON Web Tokens)** for session management
- **MongoDB** for user storage
- **localStorage** for client-side token storage

---

## 📚 User Model

### User Schema (Backend)
File: `server/models/User.js`

**Fields:**
- `name` (String, required) - User's full name
- `email` (String, required, unique) - User's email (unique in database)
- `password` (String, required, hashed) - Bcrypt hashed password
- `timestamps` - Automatic creation and update times

**Password Hashing:**
- Passwords are automatically hashed using bcrypt before saving
- Salt rounds: 10
- Never stored in plain text

**Methods:**
- `comparePassword(enteredPassword)` - Compare entered password with hashed password

---

## 🔑 API Endpoints

### 1. User Signup
**Endpoint:** `POST /api/auth/signup`

**Request Body:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "passwordConfirm": "password123"
}
```

**Validations:**
- Name: 2+ characters
- Email: Valid email format, unique in database
- Password: 6+ characters
- passwordConfirm: Must match password

**Response (Success - 201):**
```json
{
  "success": true,
  "message": "User registered successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Response (Error - 400/409):**
```json
{
  "success": false,
  "error": "Email already registered. Please login or use different email."
}
```

---

### 2. User Login
**Endpoint:** `POST /api/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (Success - 200):**
```json
{
  "success": true,
  "message": "Logged in successfully",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Response (Error - 401):**
```json
{
  "success": false,
  "error": "Invalid email or password"
}
```

---

### 3. Get Current User (Protected)
**Endpoint:** `GET /api/auth/me`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (Success - 200):**
```json
{
  "success": true,
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "John Doe",
    "email": "john@example.com"
  }
}
```

**Response (Error - 401):**
```json
{
  "success": false,
  "error": "No token provided. Please log in."
}
```

---

## 🔐 JWT Token

### Token Details

**Token Type:** Bearer Token
**Algorithm:** HS256
**Expiration:** 7 days
**Claims:**
- `userId` - User's MongoDB ID
- `email` - User's Email
- `iat` - Issued at (timestamp)
- `exp` - Expiration (timestamp)

### Token Structure
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
eyJ1c2VySWQiOiI1MDdmMWY3N2JjZjg2Y2Q3OTk0MzkwMTEiLCJlbWFpbCI6ImpvaG5AZXhhbXBsZS5jb20iLCJpYXQiOjE3MDEyMzQ1NjcsImV4cCI6MTcwMTgzOTM2N30.
xY2z_1L5kM9n0P3q4r5s6t7u8v9w0x1y2z3a4b5c6d7e8f9g0h
```

Parts:
1. **Header** - Token type and hashing algorithm
2. **Payload** - Claims and user data
3. **Signature** - Encrypted with JWT_SECRET

---

## 🛡️ Authentication Flow

### Signup Flow
```
User enters name, email, password
         ↓
Client validates form (frontend)
         ↓
POST /api/auth/signup
         ↓
Server validates data
         ↓
Check email uniqueness
         ↓
Hash password with bcrypt
         ↓
Save user to MongoDB
         ↓
Generate JWT token
         ↓
Return token + user data
         ↓
Store token in localStorage
         ↓
Store user data in localStorage
         ↓
Redirect to dashboard
```

### Login Flow
```
User enters email, password
         ↓
Client validates form (frontend)
         ↓
POST /api/auth/login
         ↓
Find user by email in MongoDB
         ↓
Compare password with bcrypt
         ↓
If match: Generate JWT token
         ↓
Return token + user data
         ↓
Store token in localStorage
         ↓
Redirect to dashboard
```

### Protected Route Access
```
User visits /dashboard
         ↓
Check if token exists in localStorage
         ↓
If no token → Redirect to /login
         ↓
If token exists → Load dashboard
         ↓
Send requests with Authorization header
         ↓
Backend verifies token
         ↓
If valid → Process request
         ↓
If invalid/expired → Return 401 error
```

---

## 💾 Frontend Storage

### localStorage Keys

**token**
```javascript
localStorage.getItem('token')
// "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**user**
```javascript
localStorage.getItem('user')
// {"id":"507f1f77bcf86cd799439011","name":"John Doe","email":"john@example.com"}
```

### Setting Data
```javascript
import { setAuthTokens } from '../utils/auth'

setAuthTokens(token, user)
```

### Getting Data
```javascript
import { getAuthToken, getAuthUser, isAuthenticated } from '../utils/auth'

const token = getAuthToken()
const user = getAuthUser()
const isLoggedIn = isAuthenticated()
```

### Clearing Data
```javascript
import { clearAuthTokens } from '../utils/auth'

clearAuthTokens() // Removes token and user from localStorage
```

---

## 📄 Frontend Components

### Pages Created

#### 1. Signup Page (`client/src/pages/Signup.jsx`)
- Form fields: name, email, password, passwordConfirm
- Client-side validation
- Error handling with user feedback
- Loading state during submission
- Link to login page
- Auto-redirect to dashboard on success

#### 2. Login Page (`client/src/pages/Login.jsx`)
- Form fields: email, password
- Email and password validation
- Error handling
- Loading state
- Link to signup page
- Demo credentials for testing
- Auto-redirect to dashboard on success

#### 3. Dashboard Page (`client/src/pages/Dashboard.jsx`)
- Protected route (only logged-in users)
- Display user profile info
- Learning statistics
- Course enrollment section
- Quick action buttons
- Logout functionality

#### 4. ProtectedRoute Component (`client/src/components/ProtectedRoute.jsx`)
- Checks if user is authenticated
- Redirects to login if not authenticated
- Wraps dashboard and other protected pages

### Services & Utils

#### API Service (`client/src/services/api.js`)
- Axios instance with interceptors
- Automatic token injection in headers
- Auto-logout on 401 errors
- Auth API methods (signup, login, getCurrentUser)
- Courses API methods (CRUD)

#### Auth Utilities (`client/src/utils/auth.js`)
- `setAuthTokens(token, user)` - Store auth data
- `getAuthToken()` - Retrieve token
- `getAuthUser()` - Retrieve user data
- `clearAuthTokens()` - Remove auth data
- `isAuthenticated()` - Check if logged in

---

## 🔌 Middleware

### JWT Verification Middleware
File: `server/middleware/auth.js`

**Function: `verifyToken`**
- Extracts token from Authorization header
- Verifies token with JWT_SECRET
- Attaches `userId` and `userEmail` to request object
- Returns 401 if token invalid/expired

**Usage:**
```javascript
router.get('/protected-route', verifyToken, controller)
```

**Function: `generateToken`**
- Creates JWT token for user
- Valid for 7 days
- Includes userId and email in payload

---

## 🔧 Configuration

### Backend Environment Variables
File: `server/.env`

```env
JWT_SECRET=your-super-secret-jwt-key-change-in-production
MONGODB_URI=mongodb://localhost:27017/skillpath-ai
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

### Security Best Practices

1. **JWT_SECRET**
   - Change in production
   - Use strong random string (32+ characters)
   - Never commit to version control

2. **Password Hashing**
   - Bcrypt salt rounds: 10
   - Takes ~100ms per password per device
   - Resistant to rainbow tables

3. **Token Storage**
   - Stored in localStorage (client-side)
   - Vulnerable to XSS attacks
   - Consider httpOnly cookies for production
   - Never log tokens

4. **HTTPS**
   - Always use HTTPS in production
   - Prevents token interception

---

## 🧪 Testing

### Test Signup
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123",
    "passwordConfirm": "password123"
  }'
```

### Test Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Test Protected Route
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer <your-token>"
```

---

## 🚀 Deployment Checklist

- [ ] Change JWT_SECRET to strong random value
- [ ] Force HTTPS in production
- [ ] Update CORS settings for production domain
- [ ] Consider implementing refresh tokens (optional)
- [ ] Add rate limiting to auth endpoints
- [ ] Enable password reset functionality
- [ ] Add email verification
- [ ] Implement 2FA (optional)
- [ ] Add user profile editing
- [ ] Implement logout from all devices
- [ ] Add session management

---

## 🔄 Frontend Routes

| Route | Component | Protected | Purpose |
|-------|-----------|-----------|---------|
| `/` | Home | No | Landing page |
| `/signup` | Signup | No | User registration |
| `/login` | Login | No | User authentication |
| `/dashboard` | Dashboard | Yes | User dashboard |

---

## 📞 Troubleshooting

### "Email already registered"
- Use different email or login with existing account
- Check if user exists in MongoDB

### "Invalid email or password"
- Check email spelling
- Verify password is correct
- Case-sensitive email check

### "No token provided"
- Login first to get token
- Check if localStorage has token
- Clear localStorage and login again

### Token Expired Error
- Token valid for 7 days
- Need to login again after expiration
- Auto-logout implemented in API service

### CORS Error
- Backend CORS already enabled
- Check API endpoint URLs match
- Verify frontend runs on port 5173

---

## 📚 Files Summary

### Backend Files
- `server/models/User.js` - User schema with bcrypt
- `server/controllers/authController.js` - Auth logic (signup, login)
- `server/routes/authRoutes.js` - Auth endpoints
- `server/middleware/auth.js` - JWT verification
- `server/.env` - JWT_SECRET configuration

### Frontend Files
- `client/src/pages/Signup.jsx` - Registration page
- `client/src/pages/Login.jsx` - Login page
- `client/src/pages/Dashboard.jsx` - Protected dashboard
- `client/src/components/ProtectedRoute.jsx` - Route protection
- `client/src/services/api.js` - API client with interceptors
- `client/src/utils/auth.js` - Auth helper functions
- `client/src/App.jsx` - Routes with protection

---

## ✅ Implementation Complete

Your authentication system is now fully implemented! Users can:
- ✅ Signup with name, email, and password
- ✅ Login with email and password
- ✅ Access protected dashboard
- ✅ Passwords securely hashed with bcrypt
- ✅ Tokens stored and managed
- ✅ Auto-logout on token expiration
- ✅ Easy token retrieval for API calls

Next steps:
1. Install `npm install` with new dependencies
2. Run backend and frontend
3. Test signup/login flows
4. Extend with more protected pages
5. Add password reset functionality
6. Implement email verification
