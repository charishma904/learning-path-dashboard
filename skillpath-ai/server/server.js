import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import path from 'path'
import { fileURLToPath } from 'url'
import courseRoutes from './routes/courseRoutes.js'
import authRoutes from './routes/authRoutes.js'
import skillRoutes from './routes/skillRoutes.js'
import learningPathRoutes from './routes/learningPathRoutes.js'
import quizRoutes from './routes/quizRoutes.js'
import progressRoutes from './routes/progressRoutes.js'
import recommendationRoutes from './routes/recommendationRoutes.js'
import aiRoutes from './routes/aiRoutes.js'

dotenv.config()

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 5000
const MONGO_URI_SRV = process.env.MONGO_URI || 'mongodb+srv://user:password@cluster0.mongodb.net/skillpath?retryWrites=true&w=majority'
const MONGO_URI_DIRECT = process.env.MONGO_URI_DIRECT || 'mongodb://localhost:27017/skillpath'

let currentMongoUri = MONGO_URI_SRV

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// MongoDB Connection with SRV fallback
async function connectDB(retries = 5) {
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      console.log(`🔄 Connecting to MongoDB (attempt ${attempt}/${retries})...`)
      const displayUri = currentMongoUri.replace(/:([^:@]{4})[^:@]*@/, ':$1****@')
      console.log(`   URI: ${displayUri}`)
      
      await mongoose.connect(currentMongoUri, {
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
        connectTimeoutMS: 10000,
        maxPoolSize: 10,
        retryWrites: true,
      })
      
      console.log('✅ MongoDB connected successfully')
      console.log(`   Connected to: ${displayUri.split('@')[1]?.split('/')[0] || 'database'}`)
      return true
    } catch (err) {
      const isSrvError = err.message.includes('querySrv') || err.message.includes('ECONNREFUSED')
      
      console.error(`❌ Attempt ${attempt} failed:`, err.message)
      
      // Switch from SRV to direct connection if SRV fails
      if (isSrvError && currentMongoUri.includes('mongodb+srv://')) {
        console.warn('\n🔄 SRV lookup failed - switching to direct connection...')
        currentMongoUri = MONGO_URI_DIRECT
      }
      
      if (attempt === retries) {
        console.error('\n❌ MongoDB connection failed after all attempts')
        console.error('\n🔍 POSSIBLE CAUSES & FIXES:')
        
        if (isSrvError && MONGO_URI_SRV.includes('mongodb+srv://')) {
          console.error('\n  📌 DNS/SRV Issue (querySrv ECONNREFUSED):')
          console.error('     • Check firewall/antivirus blocking DNS (port 53)')
          console.error('     • Try disconnecting VPN')
          console.error('     • Restart your router/modem')
          console.error('     • Check if ISP blocks MongoDB SRV lookup')
          console.error('     • Update Windows DNS settings')
        }
        
        console.error('\n  ✅ QUICK FIX - Use local MongoDB:')
        console.error('     1. Install: https://www.mongodb.com/try/download/community')
        console.error('     2. Start MongoDB: mongod')
        console.error('     3. Update .env: MONGO_URI_DIRECT=mongodb://localhost:27017/skillpath')
        console.error('     4. Restart server')
        
        console.error('\n  📋 Alternative - Get Direct Connection URI from Atlas:')
        console.error('     1. Go to MongoDB Atlas Console')
        console.error('     2. Connection > Drivers > Node.js')
        console.error('     3. Find the connection string starting with mongodb://')
        console.error('     4. Set as MONGO_URI_DIRECT in .env')
        
        return false
      }
      
      const delay = attempt < 3 ? 2000 : 5000
      console.log(`⏳ Retrying in ${delay}ms...\n`)
      await new Promise(resolve => setTimeout(resolve, delay))
    }
  }
  return false
}

// Routes
app.get('/', (req, res) => {
  res.json({
    message: '✓ SkillPath AI Backend is running!',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  })
})

// API Routes
app.use('/api/auth', authRoutes)
app.use('/api/courses', courseRoutes)
app.use('/api/skills', skillRoutes)
app.use('/api/learning-path', learningPathRoutes)
app.use('/api/quiz', quizRoutes)
app.use('/api/progress', progressRoutes)
app.use('/api/recommendation', recommendationRoutes)
app.use('/api/ai', aiRoutes)

app.get('/api/health', (req, res) => {
  res.json({
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date().toISOString()
  })
})

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Route not found',
    path: req.path
  })
})

// Error Handler
app.use((err, req, res, next) => {
  console.error('Error:', err.message)
  res.status(500).json({
    error: 'Internal Server Error',
    message: err.message
  })
})

// Start Server - Wait for DB connection first
async function startServer() {
  const dbConnected = await connectDB()
  
  if (!dbConnected) {
    console.warn('⚠️  Warning: MongoDB is not connected!')
    console.warn('   Signup and database features will NOT work')
    console.warn('   Server will still start for API testing')
  }
  
  // Try to start server on preferred port, fallback to others
  const preferredPort = parseInt(process.env.PORT) || 5000
  const portsToTry = [preferredPort, 5001, 5002, 5003, 5004]
  
  for (const port of portsToTry) {
    try {
      await new Promise((resolve, reject) => {
        const server = app.listen(port, () => {
          console.log(`
╔════════════════════════════════════════╗
║     SkillPath AI Backend Server        ║
║     Running on port ${port}             ║
║     Environment: ${process.env.NODE_ENV || 'development'}      ║
║     Database: ${dbConnected ? '✅ Connected' : '❌ Not Connected'}      ║
╚════════════════════════════════════════╝
          `)
          console.log('📡 API Endpoints:')
          console.log(`   • GET  http://localhost:${port}/`)
          console.log(`   • GET  http://localhost:${port}/api/health`)
          
          if (!dbConnected) {
            console.log('\n⚠️  NOTE: Database features disabled due to connection failure')
          }
          
          resolve(server)
        })
        
        server.on('error', (err) => {
          if (err.code === 'EADDRINUSE') {
            console.log(`❌ Port ${port} is busy, trying next port...`)
            reject(err)
          } else {
            reject(err)
          }
        })
      })
      
      // If we get here, server started successfully
      return
    } catch (err) {
      if (err.code !== 'EADDRINUSE') {
        console.error('❌ Server startup error:', err.message)
        process.exit(1)
      }
      // Continue to next port
    }
  }
  
  console.error('❌ Could not start server on any port (5000-5004)')
  console.error('💡 Try killing existing processes:')
  console.error('   Windows: netstat -ano | findstr :5000')
  console.error('   Then: taskkill /PID <PID> /F')
  process.exit(1)
}

startServer()

export default app
