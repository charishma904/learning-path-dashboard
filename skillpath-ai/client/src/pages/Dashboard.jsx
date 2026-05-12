import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAuthUser } from '../utils/auth'

export default function Dashboard() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get user from localStorage
    const storedUser = getAuthUser()
    if (storedUser) {
      setUser(storedUser)
    }
    setLoading(false)
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin">
            <div className="border-4 border-gray-300 border-t-indigo-600 rounded-full w-12 h-12"></div>
          </div>
          <p className="text-gray-600 mt-4">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* User Profile Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Your Dashboard</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Profile Card */}
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-lg p-6 border border-indigo-200">
              <h3 className="text-xl font-semibold text-indigo-900 mb-4">👤 Profile Information</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-indigo-700 font-medium">Name</p>
                  <p className="text-lg text-indigo-900 font-semibold">{user?.name}</p>
                </div>
                <div>
                  <p className="text-sm text-indigo-700 font-medium">Email</p>
                  <p className="text-lg text-indigo-900 font-semibold">{user?.email}</p>
                </div>
                <div>
                  <p className="text-sm text-indigo-700 font-medium">User ID</p>
                  <p className="text-xs text-indigo-600 font-mono break-all">{user?.id}</p>
                </div>
              </div>
            </div>

            {/* Stats Card */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-lg p-6 border border-green-200">
              <h3 className="text-xl font-semibold text-green-900 mb-4">📊 Learning Stats</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-green-700">Courses Enrolled</span>
                  <span className="text-2xl font-bold text-green-900">0</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-green-700">Completion Rate</span>
                  <span className="text-2xl font-bold text-green-900">0%</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-green-700">Learning Streak</span>
                  <span className="text-2xl font-bold text-green-900">0 days</span>
                </div>
              </div>
            </div>
          </div>

          {/* Courses Section */}
          <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">📚 Your Courses</h3>
            <div className="text-center py-8">
              <p className="text-gray-500 mb-4">You haven't enrolled in any courses yet.</p>
              <Link
                to="/explore"
                className="inline-block bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition font-semibold"
              >
                Browse Courses
              </Link>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <h4 className="text-lg font-semibold text-gray-900 mb-2">🎓 Explore Courses</h4>
            <p className="text-gray-600 text-sm mb-4">Browse our collection of AI-powered courses</p>
            <Link to="/explore" className="text-indigo-600 font-semibold hover:text-indigo-700">
              View Courses →
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <h4 className="text-lg font-semibold text-gray-900 mb-2">🎯 My Progress</h4>
            <p className="text-gray-600 text-sm mb-4">Track your learning progress and achievements</p>
            <Link to="/progress" className="text-indigo-600 font-semibold hover:text-indigo-700">
              View Progress →
            </Link>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
            <h4 className="text-lg font-semibold text-gray-900 mb-2">⚙️ Settings</h4>
            <p className="text-gray-600 text-sm mb-4">Manage your account and preferences</p>
            <Link to="/settings" className="text-indigo-600 font-semibold hover:text-indigo-700">
              Go to Settings →
            </Link>
          </div>
        </div>
      </main>
    </div>
  )
}
