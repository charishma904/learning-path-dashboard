# 🚀 SkillPath AI - Complete Setup Guide

## ✅ Project Setup Complete!

Your full-stack "SkillPath AI" project has been successfully created with all configuration files and boilerplate code.

---

## 📂 Project Structure

```
skillpath-ai/
├── client/                          # React Frontend
│   ├── src/
│   │   ├── pages/Home.jsx          # Home page component
│   │   ├── components/             # Reusable components folder
│   │   ├── App.jsx                 # Main app component
│   │   ├── main.jsx                # Entry point
│   │   ├── App.css                 # App styles
│   │   └── index.css               # Global styles (Tailwind)
│   ├── vite.config.js              # Vite configuration
│   ├── tailwind.config.js          # Tailwind CSS config
│   ├── postcss.config.js           # PostCSS config
│   ├── tsconfig.json               # TypeScript config
│   ├── index.html                  # HTML template
│   ├── package.json                # Frontend dependencies
│   └── README.md                   # Frontend documentation
│
├── server/                         # Node.js Backend
│   ├── models/
│   │   └── Course.js              # Mongoose Schema
│   ├── controllers/
│   │   └── courseController.js    # Business logic
│   ├── routes/
│   │   └── courseRoutes.js        # API routes
│   ├── server.js                  # Server entry point
│   ├── .env                       # Environment variables (✓ Configured)
│   ├── .env.example               # Environment template
│   ├── package.json               # Backend dependencies
│   └── README.md                  # Backend documentation
│
├── node_modules/                  # Root dependencies (after npm install)
├── package.json                   # Root monorepo config
├── .gitignore                     # Git ignore rules
└── README.md                      # Project documentation
```

---

## 🔧 Step 1: Install Node.js

### Windows
1. Visit: https://nodejs.org/ (Download LTS version)
2. Run the installer
3. Accept default settings
4. Verify installation:
   ```
   node --version
   npm --version
   ```

### Mac
```bash
brew install node
```

### Linux (Ubuntu)
```bash
sudo apt update
sudo apt install nodejs npm
```

---

## 📦 Step 2: Install All Dependencies

Navigate to the project root and run:

```bash
cd "c:\Users\HP\OneDrive\Desktop\Learning path web\skillpath-ai"
npm install
```

This will install:
- ✅ Root monorepo tools (concurrently)
- ✅ Frontend packages (React, Vite, Tailwind, axios, react-router-dom)
- ✅ Backend packages (Express, Mongoose, CORS, dotenv)

---

## 🗄️ Step 3: Setup MongoDB

### Option A: MongoDB Atlas (Cloud) - RECOMMENDED

1. **Create Account**
   - Visit: https://www.mongodb.com/cloud/atlas
   - Sign up (free tier available)

2. **Create a Cluster**
   - Click "Create a Deployment"
   - Select "Free" tier
   - Choose region
   - Click "Create Deployment"

3. **Get Connection String**
   - Go to "Database" → "Connect"
   - Choose "Drivers"
   - Copy the connection string
   - Format: `mongodb+srv://username:password@cluster.mongodb.net/skillpath-ai`

4. **Update .env**
   - Open `server/.env`
   - Replace `MONGODB_URI` with your connection string
   - Example:
     ```
     MONGODB_URI=mongodb+srv://yourusername:yourpassword@cluster0.xxxxx.mongodb.net/skillpath-ai
     ```

### Option B: MongoDB Local Installation

1. **Install MongoDB Community Edition**
   - Windows: https://www.mongodb.com/try/download/community
   - Mac: `brew install mongodb-community`
   - Linux: Follow official docs

2. **Start MongoDB Service**
   - **Windows**: Run `mongod` in terminal or use MongoDB Compass
   - **Mac**: `brew services start mongodb-community`
   - **Linux**: `sudo systemctl start mongod`

3. **Connection String** (Already in .env)
   ```
   MONGODB_URI=mongodb://localhost:27017/skillpath-ai
   ```

---

## 🚀 Step 4: Run the Application

### Option A: Run Everything Together (Recommended)

```bash
npm run dev
```

**This starts both servers simultaneously:**
- 🌐 Frontend: `http://localhost:5173`
- 🔧 Backend: `http://localhost:5000`

### Option B: Run Separately

**Terminal 1 - Backend Server:**
```bash
npm --workspace=server run dev
```
Backend runs on `http://localhost:5000`

**Terminal 2 - Frontend Application:**
```bash
npm --workspace=client run dev
```
Frontend runs on `http://localhost:5173`

---

## 🎯 Step 5: Test the Application

1. **Open Browser**
   - Navigate to: `http://localhost:5173`

2. **You Should See**
   - SkillPath AI homepage with navigation
   - "Backend Connection Status" section showing:
     - ✅ Green message if backend is running: "✓ Backend Connected!"
     - ❌ Red error if backend is not available

3. **Test API Directly**
   ```bash
   curl http://localhost:5000/
   curl http://localhost:5000/api/health
   ```

---

## 📚 Available Commands

### For Everything
```bash
npm run dev              # Run both frontend & backend (recommended)
npm run dev:client      # Frontend only
npm run dev:server      # Backend only
npm run build           # Build both for production
npm run install:all     # Install all dependencies
```

### Frontend Only (cd client/; then run)
```bash
npm run dev             # Start dev server
npm run build           # Build for production
npm run preview         # Preview production build
```

### Backend Only (cd server/; then run)
```bash
npm run dev             # Start with auto-reload
npm start               # Start server
```

---

## 🌐 API Endpoints Reference

### Root
```
GET http://localhost:5000/
Response: { message, version, timestamp }
```

### Health Check
```
GET http://localhost:5000/api/health
Response: { status, uptime, timestamp }
```

### Courses (Full CRUD)
```
GET    http://localhost:5000/api/courses           # Get all
GET    http://localhost:5000/api/courses/:id       # Get one
POST   http://localhost:5000/api/courses           # Create
PUT    http://localhost:5000/api/courses/:id       # Update
DELETE http://localhost:5000/api/courses/:id       # Delete
```

### Example: Create a Course
```bash
curl -X POST http://localhost:5000/api/courses \
  -H "Content-Type: application/json" \
  -d '{
    "title": "JavaScript Fundamentals",
    "description": "Learn JS basics with AI",
    "instructor": "AI Coach",
    "level": "Beginner",
    "duration": 30,
    "topics": ["Variables", "Functions", "Async"],
    "rating": 4.8,
    "enrolledCount": 250
  }'
```

---

## 🐛 Troubleshooting

### Problem: "npm: command not found"
**Solution**: 
- Install Node.js from https://nodejs.org/
- Restart terminal/PowerShell
- Verify: `node --version`

### Problem: MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**:
- Using **Local MongoDB**: Start MongoDB service (mongod)
- Using **MongoDB Atlas**: Check connection string in `.env`
- Test: `ping localhost`

### Problem: Port 5000 or 5173 Already in Use
**Solution**:
- Change ports in config files
- Or kill processes:
  - **Windows**: `netstat -ano | findstr :5000`
  - **Mac/Linux**: `lsof -i :5000`

### Problem: Frontend Shows Connection Error
**Solution**:
- Ensure backend is running: `npm --workspace=server run dev`
- Check browser console (F12) for errors
- Verify `http://localhost:5000` is accessible
- Check .env configuration matches

### Problem: Vite HMR Not Working (Hot Reload)
**Solution**:
- Clear browser cache: Ctrl+Shift+Delete
- Restart dev server
- Check firewall settings

---

## 📝 Environment Variables Explained

**server/.env** (Backend Configuration)
```env
# Database
MONGODB_URI=mongodb://localhost:27017/skillpath-ai
# Your MongoDB connection string

PORT=5000
# Server port (can be changed)

NODE_ENV=development
# Environment: development or production

CLIENT_URL=http://localhost:5173
# Frontend URL for CORS
```

---

## 🎨 Frontend Features Included

✅ **Vite** - Lightning-fast dev server with HMR
✅ **React Router** - Client-side routing (ready for new pages)
✅ **Tailwind CSS** - Modern responsive design
✅ **Axios** - API client (pre-configured proxy)
✅ **Responsive Design** - Mobile-friendly layout
✅ **API Integration** - Real-time backend connection check

---

## 🔧 Backend Features Included

✅ **Express.js** - Web framework
✅ **MongoDB + Mongoose** - Database & ODM
✅ **CORS** - Cross-origin requests enabled
✅ **Environment Config** - .env support
✅ **Course API** - Full CRUD operations
✅ **Error Handling** - Global error middleware
✅ **Auto-reload** - Development with --watch flag

---

## 📖 File Descriptions

### Frontend Key Files
- **App.jsx** - Main component with routing
- **Home.jsx** - Homepage with backend connection check
- **main.jsx** - App entry point
- **index.css** - Tailwind directives
- **vite.config.js** - Frontend proxy to backend API
- **tailwind.config.js** - Tailwind customization

### Backend Key Files
- **server.js** - Server setup and routes
- **models/Course.js** - MongoDB schema
- **controllers/courseController.js** - Business logic
- **routes/courseRoutes.js** - API endpoints
- **.env** - Configuration (MongoDB URI, PORT, etc.)

---

## 🚀 Next Steps

1. **Add More Pages**
   ```
   Create: src/pages/Courses.jsx
   Update: src/App.jsx with new route
   ```

2. **Seed Database with Courses**
   ```bash
   # Create a seed script or use MongoDB Compass
   POST /api/courses with sample data
   ```

3. **Add User Authentication**
   - Implement JWT tokens
   - Create login/signup pages
   - Protect API routes

4. **Enhance UI**
   - Add course cards
   - Implement search/filter
   - Add user dashboard

5. **Deploy Application**
   - Frontend: Vercel or Netlify
   - Backend: Heroku, Railway, or AWS
   - Database: MongoDB Atlas (already cloud-ready)

---

## 📚 Useful Resources

- **React**: https://react.dev
- **Express**: https://expressjs.com/
- **MongoDB**: https://docs.mongodb.com/
- **Tailwind**: https://tailwindcss.com/docs
- **Vite**: https://vitejs.dev/guide/
- **Mongoose**: https://mongoosejs.com/docs/

---

## ✨ Summary

Your complete full-stack project is ready! Here's what you have:

✅ **Frontend**
- React with Vite (fast dev server)
- Tailwind CSS (modern styling)
- React Router (navigation)
- Axios (API client)

✅ **Backend**
- Express.js server
- MongoDB integration
- CORS enabled
- Course API with CRUD

✅ **Configuration**
- Environment variables set
- Monorepo setup
- .gitignore configured
- Both servers auto-reload

✅ **Documentation**
- Comprehensive README
- API endpoint examples
- Troubleshooting guide
- Setup instructions

---

## 🎉 Ready to Start?

```bash
# 1. Navigate to project
cd "c:\Users\HP\OneDrive\Desktop\Learning path web\skillpath-ai"

# 2. Install dependencies (if not done)
npm install

# 3. Make sure MongoDB is running

# 4. Start everything!
npm run dev
```

**Then open your browser and visit: `http://localhost:5173`**

---

Happy coding! 🚀
