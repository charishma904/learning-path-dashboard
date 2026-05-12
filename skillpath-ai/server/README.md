# SkillPath AI - Backend Server

Express.js server with MongoDB integration for SkillPath AI

## Features

- ✅ Express.js REST API
- 📊 MongoDB with Mongoose
- 🔄 CORS enabled
- 🌍 Environment configuration
- 📝 Course management API
- 🔐 User authentication with JWT
- 🔒 Password hashing with bcrypt
- 👤 User registration & login

## Installation

```bash
npm install
```

## Configuration

Create a `.env` file in the server directory (or use `.env.example`):

```env
MONGODB_URI=mongodb://localhost:27017/skillpath-ai
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
JWT_SECRET=your-super-secret-jwt-key-change-in-production
```

## Installation of MongoDB (Local)

### Windows
1. Download from: https://www.mongodb.com/try/download/community
2. Run the installer
3. MongoDB will run as a service on `localhost:27017`

### Or use MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster and get connection string
3. Update `MONGODB_URI` in `.env`

## Development

```bash
npm run dev
```

Server will run on `http://localhost:5000`

## Production

```bash
npm start
```

## API Endpoints

### Health Check
- `GET /api/health` - Server health status

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Courses
- `GET /api/courses` - Get all courses
- `GET /api/courses/:id` - Get course by ID
- `POST /api/courses` - Create new course
- `PUT /api/courses/:id` - Update course
- `DELETE /api/courses/:id` - Delete course

## Authentication

### User Signup
**Request:**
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

**Response:**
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

### User Login
**Request:**
```bash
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

### Protected Routes
To access protected routes, include the token in Authorization header:

```bash
GET /api/auth/me
Authorization: Bearer <token>
```

## Features

### User Authentication
- ✅ Bcrypt password hashing (salt rounds: 10)
- ✅ JWT token generation (expires in 7 days)
- ✅ Email validation and uniqueness check
- ✅ Password confirmation validation
- ✅ Protected route middleware
- ✅ Auto token verification in requests

### User Model
- name: User's full name
- email: Unique email address
- password: Hashed with bcrypt
- timestamps: Created and updated at

## Next Steps

For more authentication details, see [AUTHENTICATION.md](../AUTHENTICATION.md)

## Security Notes

1. Change `JWT_SECRET` in production
2. Use HTTPS in production
3. Passwords never logged or stored in plain text
4. Consider implementing:
   - Password reset functionality
   - Email verification
   - Rate limiting on auth endpoints
   - Refresh tokens

