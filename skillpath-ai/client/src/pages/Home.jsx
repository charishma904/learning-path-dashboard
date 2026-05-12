import axios from 'axios'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { isAuthenticated, getAuthUser } from '../utils/auth'
import AIRecommendation from '../components/AIRecommendation'

export default function Home() {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const isAuth = isAuthenticated()
  const user = getAuthUser()

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        const response = await axios.get('http://localhost:5000/')
        setData(response.data)
      } catch (err) {
        setError(err.message)
        console.error('Error fetching data:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <section className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Learn Skills with AI Coach
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Personalized learning path powered by artificial intelligence
          </p>
          {isAuth ? (
            <Link to="/dashboard" className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 transition inline-block">
              Go to Dashboard
            </Link>
          ) : (
            <Link to="/signup" className="bg-indigo-600 text-white px-8 py-3 rounded-lg hover:bg-indigo-700 transition inline-block">
              Get Started
            </Link>
          )}
        </section>

        <section className="bg-white rounded-lg shadow-lg p-8 mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">Backend Connection Status</h3>
          {loading && (
            <div className="text-center py-8">
              <div className="inline-block animate-spin">
                <div className="border-4 border-gray-300 border-t-indigo-600 rounded-full w-12 h-12"></div>
              </div>
              <p className="text-gray-600 mt-4">Connecting to server...</p>
            </div>
          )}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-800">
                <strong>Connection Error:</strong> {error}
              </p>
              <p className="text-red-600 text-sm mt-2">Make sure the backend server is running</p>
            </div>
          )}
          {data && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-green-800">
                <strong>✓ Backend Connected!</strong>
              </p>
              <p className="text-gray-700 mt-2">{data.message}</p>
            </div>
          )}
        </section>

        <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h4 className="text-xl font-bold text-gray-900 mb-2">📚 Structured Learning</h4>
            <p className="text-gray-600">Comprehensive courses designed to help you master new skills</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h4 className="text-xl font-bold text-gray-900 mb-2">🤖 AI-Powered</h4>
            <p className="text-gray-600">Personalized curriculum adapted to your learning style</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <h4 className="text-xl font-bold text-gray-900 mb-2">⚡ Fast-Paced</h4>
            <p className="text-gray-600">Learn at your own pace with flexible scheduling</p>
          </div>
        </section>

        {/* AI Recommendation Demo */}
        <section className="mb-12">
          <AIRecommendation />
        </section>
      </main>
    </div>
  )
}
