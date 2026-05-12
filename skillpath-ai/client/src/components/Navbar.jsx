import { Link, useNavigate, useLocation } from 'react-router-dom'
import { getAuthUser, clearAuthTokens, isAuthenticated } from '../utils/auth'

export default function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const user = getAuthUser()
  const isAuth = isAuthenticated()

  const handleLogout = () => {
    clearAuthTokens()
    navigate('/login')
  }

  const isActive = (path) => location.pathname === path

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-indigo-600 hover:text-indigo-700 transition">
            SkillPath AI
          </Link>

          {/* Navigation Links */}
          <div className="flex items-center space-x-1 md:space-x-2">
            {isAuth ? (
              <>
                {/* Dashboard Link */}
                <Link
                  to="/dashboard"
                  className={`px-4 py-2 rounded-lg font-semibold transition ${
                    isActive('/dashboard')
                      ? 'bg-indigo-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Dashboard
                </Link>

                {/* Courses / Explore Link */}
                <Link
                  to="/explore"
                  className={`px-4 py-2 rounded-lg font-semibold transition ${
                    (isActive('/explore') || isActive('/courses'))
                      ? 'bg-indigo-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Explore
                </Link>

                {/* Progress Link */}
                <Link
                  to="/progress"
                  className={`px-4 py-2 rounded-lg font-semibold transition ${
                    isActive('/progress')
                      ? 'bg-indigo-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Progress
                </Link>

                {/* User Dropdown */}
                <div className="flex items-center space-x-4 ml-4">
                  <span className="text-gray-700 font-semibold hidden sm:inline">
                    {user?.name}
                  </span>
                  <button
                    onClick={handleLogout}
                    className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition font-semibold"
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <>
                {/* Login Link */}
                <Link
                  to="/login"
                  className={`px-4 py-2 rounded-lg font-semibold transition ${
                    isActive('/login')
                      ? 'bg-indigo-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  Login
                </Link>

                {/* Signup Link */}
                <Link
                  to="/signup"
                  className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition font-semibold ml-2"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}
