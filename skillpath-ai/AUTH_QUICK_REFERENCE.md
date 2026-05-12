# 🔐 Authentication Quick Reference

## 📋 Overview
Complete user authentication system with:
- ✅ User registration (signup)
- ✅ User login
- ✅ Password hashing (bcrypt)
- ✅ JWT tokens (7 days expiry)
- ✅ Protected routes
- ✅ localStorage token storage

---

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Both Servers
```bash
npm run dev
```

### 3. Visit in Browser
- Frontend: http://localhost:5173
- Click "Sign Up" or "Login"

---

## 📍 Routes

| Route | Public | Description |
|-------|--------|-------------|
| `/` | ✅ | Home page |
| `/signup` | ✅ | Register account |
| `/login` | ✅ | Login account |
| `/dashboard` | ❌ | Protected - Login required |

---

## 🔑 API Endpoints

### Signup
```bash
POST /api/auth/signup
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "passwordConfirm": "password123"
}
```

### Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

### Get Current User (Protected)
```bash
GET /api/auth/me
Authorization: Bearer <token>
```

---

## 💻 Frontend Code Examples

### Check if User is Logged In
```javascript
import { isAuthenticated, getAuthUser } from '../utils/auth'

if (isAuthenticated()) {
  const user = getAuthUser()
  console.log(`Hello ${user.name}!`)
}
```

### Call Protected API
```javascript
import { authAPI } from '../services/api'

const user = await authAPI.getCurrentUser()
```

### Logout
```javascript
import { clearAuthTokens } from '../utils/auth'

clearAuthTokens()
window.location.href = '/login'
```

---

## 🗂️ File Structure

### Backend
```
server/
├── models/User.js              # User schema with bcrypt
├── controllers/authController.js # Signup, login logic
├── routes/authRoutes.js        # Auth endpoints
├── middleware/auth.js          # JWT verification
└── .env                        # JWT_SECRET
```

### Frontend
```
client/src/
├── pages/
│   ├── Signup.jsx             # Registration form
│   ├── Login.jsx              # Login form
│   ├── Dashboard.jsx          # Protected user dashboard
│   └── Home.jsx               # Home page
├── components/
│   └── ProtectedRoute.jsx     # Route protection
├── services/api.js            # API client
└── utils/auth.js              # Token management
```

---

## 🔐 Data Flow

### User Registration
```
Signup Form
    ↓
Validate (name, email, password match)
    ↓
POST /api/auth/signup
    ↓
Backend: Hash password → Save user
    ↓
Generate JWT token
    ↓
Front: Store token in localStorage
    ↓
Redirect → /dashboard
```

### User Login
```
Login Form
    ↓
Validate (email exists, password valid)
    ↓
POST /api/auth/login
    ↓
Backend: Find user → Compare password
    ↓
Generate JWT token
    ↓
Front: Store token in localStorage
    ↓
Redirect → /dashboard
```

### Accessing Protected Route
```
User visits /dashboard
    ↓
ProtectedRoute checks localStorage
    ↓
No token? → Redirect to /login
    ↓
Has token? → Render Dashboard
    ↓
API calls automatically include token
```

---

## 🧪 Testing

### Test Signup via cURL
```bash
curl -X POST http://localhost:5000/api/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "password123",
    "passwordConfirm": "password123"
  }'
```

### Test Login via cURL
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

### Get Token from Response
```bash
# Copy "token" value from response
# Use in protected requests
```

### Access Protected Route
```bash
curl -X GET http://localhost:5000/api/auth/me \
  -H "Authorization: Bearer <your-token-here>"
```

---

## 🔒 Security Features

✅ **Password Hashing**
- Bcrypt with 10 salt rounds
- Never stored in plain text
- Automatic before saving to DB

✅ **JWT Tokens**
- Algorithm: HS256
- Expiration: 7 days
- Signed with JWT_SECRET

✅ **Protected Routes**
- Middleware verifies token
- Returns 401 if invalid/expired
- Auto-logout on client side

✅ **Input Validation**
- Email format check
- Password length (6+ chars)
- Name required
- Email uniqueness check

---

## 📱 Client-Side Storage

**localStorage keys:**
- `token` - JWT token for authenticated requests
- `user` - User object with id, name, email

```javascript
// Access stored data
const token = localStorage.getItem('token')
const user = JSON.parse(localStorage.getItem('user'))
```

---

## ⚙️ Configuration

### Backend (.env)
```env
JWT_SECRET=your-super-secret-key-change-in-production
MONGODB_URI=mongodb://localhost:27017/skillpath-ai
PORT=5000
```

### Frontend (vite.config.js)
- API proxy: `/api` → `http://localhost:5000`
- Automatic token injection in headers

---

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| "Email already registered" | Use different email or login |
| "Invalid email or password" | Check credentials, case-sensitive |
| "No token provided" | Login first, then try again |
| "Token expired" | Login again (valid 7 days) |
| Cannot connect to backend | Start backend: `npm --workspace=server run dev` |
| 404 on signup page | Frontend running on 5173? |

---

## 🔄 Token Flow

```
1. User logs in
   ↓
2. Backend sends JWT token
   ↓
3. Frontend stores in localStorage
   ↓
4. Axios interceptor adds to requests
   ↓
5. Backend verifies token in middleware
   ↓
6. Token expires? → Auto-logout
   ↓
7. User redirected to login
```

---

## 🚀 Next Steps

1. **Run the app**
   ```bash
   npm run dev
   ```

2. **Test signup**
   - Visit http://localhost:5173/signup
   - Fill form and click "Sign Up"

3. **Test protected route**
   - Should redirect to dashboard
   - See user info displayed

4. **Test logout**
   - Click "Logout" button
   - Should redirect to home/login

5. **Add more features**
   - Password reset
   - Email verification
   - User profile editing
   - 2FA (Two-Factor Auth)

---

## 📚 Documentation

For detailed docs, see:
- [AUTHENTICATION.md](./AUTHENTICATION.md) - Full authentication docs
- [server/README.md](./server/README.md) - Backend details
- [client/README.md](./client/README.md) - Frontend details

---

## ✨ Features Implemented

✅ User Registration with validation
✅ User Login with password verification
✅ Bcrypt password hashing
✅ JWT token generation (7 day expiry)
✅ Protected Routes component
✅ Token storage in localStorage
✅ Automatic token injection in API calls
✅ Auto logout on token expiration
✅ Beautiful signup/login forms
✅ User dashboard
✅ Logout functionality
✅ Error handling with user feedback
✅ Loading states
✅ Responsive design

---

**Ready to authenticate! Start with `npm run dev` 🚀**
