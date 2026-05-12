# SkillPath AI - Frontend

React.js frontend built with Vite and styled with Tailwind CSS

## Features

- ⚡ Vite for fast development
- 🎨 Tailwind CSS for styling
- 🚀 React Router for navigation
- 📡 Axios for API calls
- 🔐 User authentication with JWT
- 👤 User signup and login
- 🛡️ Protected routes
- 💾 localStorage for token management

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Server will run on `http://localhost:5173`

## Authentication Features

### Pages
- **Home** (`/`) - Landing page with navigation
- **Signup** (`/signup`) - User registration
- **Login** (`/login`) - User authentication
- **Dashboard** (`/dashboard`) - Protected user dashboard

### Services
- **API Service** (`src/services/api.js`) - Configured axios with interceptors
- **Auth Utilities** (`src/utils/auth.js`) - Token and user management

### Components
- **ProtectedRoute** (`src/components/ProtectedRoute.jsx`) - Route protection wrapper

## Authentication Flow

### Signup
1. User fills form (name, email, password, confirm password)
2. Frontend validates form
3. Sends POST request to `/api/auth/signup`
4. Backend creates user and returns JWT token
5. Token and user stored in localStorage
6. Redirect to dashboard

### Login
1. User enters email and password
2. Frontend validates input
3. Sends POST request to `/api/auth/login`
4. Backend verifies credentials and returns JWT
5. Token and user stored in localStorage
6. Redirect to dashboard

### Protected Routes
1. Check if token exists in localStorage
2. If not → redirect to login
3. If exists → render protected component

## API Integration

### Signup
```javascript
import { authAPI } from '../services/api'

const response = await authAPI.signup(name, email, password, passwordConfirm)
```

### Login
```javascript
const response = await authAPI.login(email, password)
```

### Get Current User
```javascript
const response = await authAPI.getCurrentUser()
```

## Token Management

### Store Token
```javascript
import { setAuthTokens } from '../utils/auth'

setAuthTokens(token, user)
```

### Get Token
```javascript
import { getAuthToken } from '../utils/auth'

const token = getAuthToken()
```

### Clear Token (Logout)
```javascript
import { clearAuthTokens } from '../utils/auth'

clearAuthTokens()
```

### Check Authentication
```javascript
import { isAuthenticated } from '../utils/auth'

if (isAuthenticated()) {
  // User is logged in
}
```

## Environment Setup

Make sure backend is running on `http://localhost:5000`

Vite is configured to proxy `/api/` requests to backend (see `vite.config.js`)

## Build

```bash
npm run build
```

## Preview

```bash
npm run preview
```

## API Endpoints Used

- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User authentication
- `GET /api/auth/me` - Get current user
- `GET /api/courses` - Get all courses
- `GET /api/health` - API health check

## Troubleshooting

### "Cannot connect to backend"
- Ensure backend is running: `npm --workspace=server run dev`
- Check backend runs on `http://localhost:5000`
- Check browser console for errors (F12)

### Token not persisting
- Check localStorage in DevTools (F12 → Application → Storage)
- Verify localStorage key is `token`
- Clear localStorage and login again

### Protected route redirecting to login
- Check if token is valid in localStorage
- Token may have expired (valid for 7 days)
- Try logging in again

## For More Details

See [AUTHENTICATION.md](../AUTHENTICATION.md) for comprehensive authentication documentation


## Build

```bash
npm run build
```
