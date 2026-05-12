# SkillPath AI - Full-Stack Learning Platform

A modern full-stack web application for AI-powered personalized learning. Built with React, Express.js, MongoDB, and Tailwind CSS.

## 🚀 Project Structure

```
skillpath-ai/
├── client/                 # React frontend (Vite + Tailwind)
│   ├── src/
│   │   ├── pages/         # Page components
│   │   ├── components/    # Reusable components
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── server/                # Node.js backend (Express + MongoDB)
│   ├── models/           # Mongoose schemas
│   ├── controllers/      # Business logic
│   ├── routes/           # API endpoints
│   ├── server.js         # Server entry point
│   ├── .env              # Environment variables
│   └── package.json
│
└── package.json           # Root package (monorepo setup)
```

## 🛠️ Tech Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Utility-first CSS framework
- **React Router** - Client-side routing
- **Axios** - HTTP client

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **CORS** - Cross-origin resource sharing

## 📋 Prerequisites

Before you begin, make sure you have installed:

1. **Node.js** (v16 or higher)
   - Download: https://nodejs.org/
   - Verify: `node --version` && `npm --version`

2. **MongoDB** (Local or Atlas)
   - **Local**: https://www.mongodb.com/try/download/community
   - **Cloud**: https://www.mongodb.com/cloud/atlas

## ⚡ Quick Start

### 1. Install Dependencies

```bash
# Install root dependencies (includes concurrently for running both servers)
npm install

# Install client dependencies
npm --workspace=client install

# Install server dependencies
npm --workspace=server install
```

### 2. Configure Environment Variables

**Backend (.env file already created)**

Check `server/.env`:

```env
MONGODB_URI=mongodb://localhost:27017/skillpath-ai
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

### 3. Setup MongoDB

**Option A: MongoDB Atlas (Recommended for beginners)**

1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a free cluster
3. Get your connection string
4. Update `MONGODB_URI` in `server/.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/skillpath-ai
   ```

**Option B: Local MongoDB**

1. Install MongoDB Community Edition
2. Start MongoDB service:
   - **Windows**: `mongod` or use MongoDB Compass
   - **Mac**: `brew services start mongodb-community`
   - **Linux**: `sudo systemctl start mongod`
3. Verify connection: `mongodb://localhost:27017/skillpath-ai`

### 4. Run the Application

#### Option A: Run Both Frontend and Backend Together

```bash
npm run dev
```

This starts both servers concurrently:
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

#### Option B: Run Separately

**Terminal 1 - Frontend:**
```bash
npm --workspace=client run dev
```
Frontend runs on `http://localhost:5173`

**Terminal 2 - Backend:**
```bash
npm --workspace=server run dev
```
Backend runs on `http://localhost:5000`

## 📚 Available Commands

### Root Commands
```bash
npm run dev              # Run both frontend and backend
npm run dev:client      # Run frontend only
npm run dev:server      # Run backend only
npm run build           # Build both projects
npm run install:all     # Install all dependencies
```

### Frontend Commands (in `client/` directory)
```bash
npm run dev             # Start dev server (port 5173)
npm run build           # Build for production
npm run preview         # Preview production build
```

### Backend Commands (in `server/` directory)
```bash
npm run dev             # Start with auto-reload (port 5000)
npm start               # Start server
```

## 🌐 API Endpoints

### Health Check
```
GET http://localhost:5000/api/health
```

### Courses
```
GET    /api/courses           # Get all courses
GET    /api/courses/:id       # Get course by ID
POST   /api/courses           # Create new course
PUT    /api/courses/:id       # Update course
DELETE /api/courses/:id       # Delete course
```

**Example: Create a Course**
```bash
curl -X POST http://localhost:5000/api/courses \
  -H "Content-Type: application/json" \
  -d '{
    "title": "React Basics",
    "description": "Learn React fundamentals",
    "instructor": "AI Coach",
    "level": "Beginner",
    "duration": 20,
    "topics": ["JSX", "Components", "State"],
    "rating": 4.5,
    "enrolledCount": 100
  }'
```

## 🎨 Frontend Features

- **Home Page**: Landing page with server connection status
- **Responsive Design**: Mobile-friendly with Tailwind CSS
- **API Integration**: Real-time data fetching from backend
- **Error Handling**: User-friendly error messages
- **Loading States**: Visual feedback during data fetching

## 🔧 Project Configuration Files

### Frontend
- `vite.config.js` - Vite build configuration with proxy
- `tailwind.config.js` - Tailwind CSS customization
- `tsconfig.json` - TypeScript configuration

### Backend
- `.env` - Environment variables (already set up)
- `package.json` - Dependencies and scripts

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: 
- Start MongoDB service
- Or use MongoDB Atlas cloud connection
- Check `MONGODB_URI` in `.env`

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution**:
- Change port in `.env`: `PORT=5001`
- Or kill process: `netstat -ano | findstr :5000` (Windows)

### Vite HMR Issues
If frontend doesn't hot-reload:
- Clear browser cache
- Restart dev server
- Check if firewall is blocking port 5173

### CORS Error
```
Access to XMLHttpRequest has been blocked by CORS
```
**Solution**: 
- Backend already has CORS enabled
- Make sure frontend and backend URLs match
- Check `CLIENT_URL` in `server/.env`

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [MongoDB University](https://university.mongodb.com)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Vite Documentation](https://vitejs.dev)

## 🎯 Next Steps

1. **Add Authentication**: Implement user login/signup
2. **Database Seeding**: Add sample courses to MongoDB
3. **User Management**: Create user enrollment system
4. **Progress Tracking**: Add course progress tracking
5. **AI Integration**: Connect to AI/ML APIs
6. **Deployment**: Deploy to Heroku, Vercel, or AWS

## 📄 License

This project is open source and available under the ISC License.

## 🤝 Contributing

Feel free to fork, modify, and improve this project!

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review individual README files in `client/` and `server/`
3. Check MongoDB and Node.js documentation

---

**Happy coding! 🚀**
