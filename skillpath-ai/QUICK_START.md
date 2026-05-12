# Quick Reference Card

## 🚀 Quick Start Commands

### First Time Setup
```bash
# Navigate to project
cd "c:\Users\HP\OneDrive\Desktop\Learning path web\skillpath-ai"

# Install all dependencies
npm install

# Make sure MongoDB is running (local or Atlas configured)

# Start both servers
npm run dev
```

### URLs to Access
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:5000
- **API Health**: http://localhost:5000/api/health

---

## 📋 Commands Reference

### Run Commands
```bash
npm run dev              # Run frontend + backend together ⭐
npm run dev:client      # Frontend only
npm run dev:server      # Backend only
npm run build           # Build for production
npm run install:all     # Reinstall all packages
```

### Frontend (cd client/)
```bash
npm run dev             # Start dev server (5173)
npm run build           # Build for production
npm run preview         # Preview prod build
```

### Backend (cd server/)
```bash
npm run dev             # Start with hot-reload (5000)
npm start               # Start normally
```

---

## 🔌 API Quick Reference

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | `/` | Server status |
| GET | `/api/health` | Health check |
| GET | `/api/courses` | Get all courses |
| GET | `/api/courses/:id` | Get one course |
| POST | `/api/courses` | Create course |
| PUT | `/api/courses/:id` | Update course |
| DELETE | `/api/courses/:id` | Delete course |

---

## 🛠️ Environment Variables

### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/skillpath-ai
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

**Change these if needed:**
- MongoDB is on different machine
- Want different port
- Using MongoDB Atlas

---

## 📁 Project Structure Overview

```
skillpath-ai/
├── client/              React frontend (Vite + Tailwind)
├── server/              Node.js backend (Express + MongoDB)
├── README.md            Full documentation
├── SETUP_GUIDE.md       Detailed setup instructions
├── QUICK_START.md       This file
└── package.json         Root monorepo config
```

---

## ⚡ Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| npm not found | Install Node.js from nodejs.org |
| MongoDB not connecting | Start mongod or check Atlas connection string |
| Port already in use | Change PORT in .env and vite.config |
| Frontend won't connect | Verify backend is running on 5000 |
| Port 5173/5000 in use | `lsof -i :5000` then kill process |

---

## 🎯 Dependencies Installed

### Frontend
- react@18.2.0
- react-dom@18.2.0
- react-router-dom@6.20.0
- axios@1.6.0
- tailwindcss@3.3.6
- vite@5.0.0

### Backend
- express@4.18.2
- mongoose@8.0.0
- cors@2.8.5
- dotenv@16.3.1

---

## ✨ What's Next?

1. Get Node.js running
2. Install dependencies: `npm install`
3. Setup MongoDB (local or Atlas)
4. Run: `npm run dev`
5. Open: http://localhost:5173

**That's it! You're ready to build your AI learning platform! 🚀**

---

## 📞 Helpful Links

- Node.js: https://nodejs.org/
- MongoDB Atlas: https://www.mongodb.com/cloud/atlas
- Local MongoDB: https://www.mongodb.com/try/download/community
- React Docs: https://react.dev
- Tailwind Docs: https://tailwindcss.com/docs
- Express Docs: https://expressjs.com/

---

For detailed setup instructions, see **SETUP_GUIDE.md**
For full project info, see **README.md**
