import axios from 'axios'

const API_BASE_URL = 'http://localhost:5000/api'

async function testLogin() {
  try {
    console.log('Testing login with demo@example.com / password123')
    const response = await axios.post(`${API_BASE_URL}/auth/login`, {
      email: 'demo@example.com',
      password: 'password123'
    })
    console.log('✅ Login successful:', response.data)
  } catch (error) {
    console.error('❌ Login failed:', error.response?.data || error.message)
  }
}

testLogin()