import User from '../models/User.js'
import { generateToken } from '../middleware/auth.js'

// Signup - Register new user
export const signup = async (req, res) => {
  try {
    const { name, email, password, passwordConfirm } = req.body

    // Validation
    if (!name || !email || !password || !passwordConfirm) {
      return res.status(400).json({
        success: false,
        error: 'Please provide all required fields'
      })
    }

    if (password !== passwordConfirm) {
      return res.status(400).json({
        success: false,
        error: 'Passwords do not match'
      })
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        error: 'Password must be at least 6 characters'
      })
    }

    // Check if user already exists
    const existingUser = await User.findOne({ email })
    if (existingUser) {
      return res.status(409).json({
        success: false,
        error: 'Email already registered. Please login or use different email.'
      })
    }

    // Create new user
    const user = await User.create({
      name,
      email,
      password
    })

    // Generate token
    const token = generateToken(user._id, user.email)

    // Return user data (without password)
    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    })
  } catch (error) {
    console.error('Signup error:', error.message)
    
    // Handle MongoDB validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message)
      return res.status(400).json({
        success: false,
        error: messages[0] || 'Validation error'
      })
    }

    res.status(500).json({
      success: false,
      error: error.message || 'Error registering user'
    })
  }
}

// Login - Authenticate user
export const login = async (req, res) => {
  try {
    const { email, password } = req.body

    console.log('🔍 LOGIN ATTEMPT:')
    console.log('   Email received:', email)
    console.log('   Password received length:', password ? password.length : 'undefined')

    // Validation
    if (!email || !password) {
      console.log('❌ Missing email or password')
      return res.status(400).json({
        success: false,
        error: 'Please provide email and password'
      })
    }

    // Find user by email and include password field (normally excluded)
    const user = await User.findOne({ email }).select('+password')
    console.log('   User found:', user ? 'YES' : 'NO')

    if (!user) {
      console.log('❌ User not found for email:', email)
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      })
    }

    // Compare passwords
    const isPasswordCorrect = await user.comparePassword(password)
    console.log('   Password match:', isPasswordCorrect ? 'YES' : 'NO')

    if (!isPasswordCorrect) {
      console.log('❌ Password mismatch')
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      })
    }

    console.log('✅ Login successful for:', email)

    // Generate token
    const token = generateToken(user._id, user.email)

    res.status(200).json({
      success: true,
      message: 'Logged in successfully',
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    })
  } catch (error) {
    console.error('❌ Login error:', error.message)
    res.status(500).json({
      success: false,
      error: error.message || 'Error logging in'
    })
  }
}

// Get current user (protected route example)
export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.userId)

    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'User not found'
      })
    }

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        name: user.name,
        email: user.email
      }
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Error fetching user'
    })
  }
}
