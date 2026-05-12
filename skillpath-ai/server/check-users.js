import mongoose from 'mongoose'
import User from './models/User.js'

const MONGO_URI = 'mongodb://localhost:27017/skillpath'

async function checkUsers() {
  try {
    await mongoose.connect(MONGO_URI)
    console.log('Connected to MongoDB')

    const users = await User.find().select('name email password')
    console.log(`Found ${users.length} users:`)
    users.forEach(user => {
      console.log(`- ${user.name} (${user.email})`)
      console.log(`  Password hash: ${user.password.substring(0, 20)}...`)
      console.log(`  Password length: ${user.password.length}`)
    })

    if (users.length === 0) {
      console.log('No users found. Let\'s create a test user...')
      const testUser = await User.create({
        name: 'Test User',
        email: 'test@example.com',
        password: 'password123'
      })
      console.log('Test user created:', testUser.email)
    }

    // Create demo user if it doesn't exist
    const demoUser = await User.findOne({ email: 'demo@example.com' })
    if (!demoUser) {
      console.log('Creating demo user...')
      await User.create({
        name: 'Demo User',
        email: 'demo@example.com',
        password: 'password123'
      })
      console.log('Demo user created: demo@example.com / password123')
    } else {
      console.log('Demo user already exists')
    }

  } catch (error) {
    console.error('Error:', error.message)
  } finally {
    await mongoose.disconnect()
  }
}

checkUsers()