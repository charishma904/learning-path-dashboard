import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production'

// Middleware to verify JWT token
export const verifyToken = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'No token provided. Please log in.'
      })
    }

    const decoded = jwt.verify(token, JWT_SECRET)
    req.userId = decoded.userId
    req.userEmail = decoded.email
    next()
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        error: 'Token has expired. Please log in again.'
      })
    }
    
    return res.status(401).json({
      success: false,
      error: 'Invalid token. Please log in.'
    })
  }
}

// Function to generate JWT token
export const generateToken = (userId, email) => {
  return jwt.sign(
    { userId, email },
    JWT_SECRET,
    { expiresIn: '7d' } // Token expires in 7 days
  )
}

// Middleware to optionally verify JWT token (doesn't block if missing)
export const optionalAuth = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]

    if (token) {
      const decoded = jwt.verify(token, JWT_SECRET)
      req.userId = decoded.userId
      req.userEmail = decoded.email
    }
  } catch (error) {
    // Ignore errors for optional auth, just proceed without userId
    console.log('Optional auth failed:', error.message)
  }
  next()
}

export default verifyToken
