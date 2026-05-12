import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { coursesAPI } from '../services/api'

// Course Card Component
function CourseCard({ course, onSelect, onQuiz }) {
  return (
    <div
      onClick={() => onSelect(course._id)}
      className="cursor-pointer bg-white rounded-lg shadow-md hover:shadow-lg transition duration-300 overflow-hidden"
    >
      <div className="bg-gradient-to-r from-indigo-500 to-blue-500 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xl font-bold text-white">{course.title}</h3>
            <p className="text-sm text-indigo-100 mt-2">{course.level || 'Beginner'}</p>
          </div>
          <span className="text-sm text-indigo-100">{course.duration || 0} hrs</span>
        </div>
      </div>

      <div className="p-4">
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{course.description}</p>

        <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
          <span>{course.instructor || 'Instructor TBD'}</span>
          <span>{course.rating?.toFixed(1) || '0.0'} ⭐</span>
        </div>

        <div className="flex gap-2">
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              onSelect(course._id)
            }}
            className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition font-semibold"
          >
            View Details
          </button>
          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              onQuiz(course._id)
            }}
            className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition font-semibold"
          >
            Quiz
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Courses() {
  const navigate = useNavigate()
  const [courses, setCourses] = useState([])
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const filteredCourses = courses.filter((course) =>
    course.title.toLowerCase().includes(search.toLowerCase())
  )

  const handleCourseSelect = (courseId) => {
    navigate(`/course/${courseId}`)
  }

  const handleQuizClick = (courseId) => {
    navigate(`/quiz/${courseId}`)
  }

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true)
        setError('')
        const response = await coursesAPI.getAll()
        console.log('Courses API response:', response.data)
        if (response.data.success) {
          setCourses(response.data.data)
        } else {
          setError('Unable to load courses')
        }
      } catch (err) {
        console.error('Error fetching courses:', err)
        setError(err.response?.data?.error || 'Error fetching courses')
        
        // Fallback: hardcoded courses if API fails
        console.log('Using fallback hardcoded courses')
        const fallbackCourses = [
          {
            _id: 'web-dev',
            title: 'Web Development',
            description: 'Learn to build modern websites and web applications from scratch.',
            instructor: 'SkillPath Team',
            level: 'Beginner',
            duration: 40,
            roadmap: ['HTML Fundamentals', 'CSS Styling', 'JavaScript Basics', 'Responsive Design'],
            platforms: [{ name: 'Udemy', url: 'https://www.udemy.com' }],
            videos: ['https://www.youtube.com/embed/3JluqTojuME'],
            rating: 4.5
          },
          {
            _id: 'app-dev',
            title: 'App Development',
            description: 'Build mobile and desktop applications using modern frameworks.',
            instructor: 'SkillPath Team',
            level: 'Intermediate',
            duration: 50,
            roadmap: ['Programming Fundamentals', 'UI/UX Design', 'React Native'],
            platforms: [{ name: 'Udacity', url: 'https://www.udacity.com' }],
            videos: ['https://www.youtube.com/embed/0-S5a0eXPoc'],
            rating: 4.3
          },
          {
            _id: 'ai',
            title: 'Artificial Intelligence',
            description: 'Master AI concepts, machine learning, and deep learning techniques.',
            instructor: 'SkillPath Team',
            level: 'Advanced',
            duration: 60,
            roadmap: ['Python Programming', 'Statistics & Probability', 'Machine Learning'],
            platforms: [{ name: 'Coursera', url: 'https://www.coursera.org' }],
            videos: ['https://www.youtube.com/embed/bMknfKXIFA8'],
            rating: 4.7
          },
          {
            _id: 'dsa',
            title: 'Data Structures & Algorithms',
            description: 'Learn essential data structures and algorithmic problem-solving techniques.',
            instructor: 'SkillPath Team',
            level: 'Intermediate',
            duration: 45,
            roadmap: ['Arrays & Lists', 'Trees & Graphs', 'Sorting & Searching', 'Dynamic Programming'],
            platforms: [{ name: 'LeetCode', url: 'https://www.leetcode.com' }],
            videos: ['https://www.youtube.com/embed/8hly31xrwes'],
            rating: 4.6
          },
          {
            _id: 'programming-basics',
            title: 'Programming Basics',
            description: 'Start your programming journey with fundamental concepts and best practices.',
            instructor: 'SkillPath Team',
            level: 'Beginner',
            duration: 30,
            roadmap: ['Variables & Data Types', 'Control Flow', 'Functions', 'Object-Oriented Programming'],
            platforms: [{ name: 'Codecademy', url: 'https://www.codecademy.com' }],
            videos: ['https://www.youtube.com/embed/kQZeJrKa2W8'],
            rating: 4.4
          },
          {
            _id: 'git-github',
            title: 'Git & GitHub',
            description: 'Master version control and collaborative development workflows.',
            instructor: 'SkillPath Team',
            level: 'Beginner',
            duration: 20,
            roadmap: ['Git Basics', 'Branches & Merging', 'Remote Repositories', 'Collaboration'],
            platforms: [{ name: 'GitHub Docs', url: 'https://docs.github.com' }],
            videos: ['https://www.youtube.com/embed/RGOj5yH7evk'],
            rating: 4.8
          },
          {
            _id: 'deep-learning',
            title: 'Deep Learning',
            description: 'Dive into neural networks, CNNs, RNNs, and advanced deep learning architectures.',
            instructor: 'SkillPath Team',
            level: 'Advanced',
            duration: 70,
            roadmap: ['Neural Networks', 'Convolutional Networks', 'Recurrent Networks', 'Transformers'],
            platforms: [{ name: 'Fast.ai', url: 'https://www.fast.ai' }],
            videos: ['https://www.youtube.com/embed/Yy3RQVBKpjE'],
            rating: 4.9
          },
          {
            _id: 'problem-solving',
            title: 'Problem Solving',
            description: 'Develop critical thinking and systematic problem-solving skills.',
            instructor: 'SkillPath Team',
            level: 'Beginner',
            duration: 25,
            roadmap: ['Problem Analysis', 'Solution Design', 'Debugging', 'Optimization'],
            platforms: [{ name: 'HackerRank', url: 'https://www.hackerrank.com' }],
            videos: ['https://www.youtube.com/embed/rDQnXcQAKs0'],
            rating: 4.5
          },
          {
            _id: 'software-development',
            title: 'Software Development',
            description: 'Learn complete software development lifecycle from planning to deployment.',
            instructor: 'SkillPath Team',
            level: 'Intermediate',
            duration: 55,
            roadmap: ['SDLC', 'Agile Methods', 'Testing & QA', 'DevOps'],
            platforms: [{ name: 'Pluralsight', url: 'https://www.pluralsight.com' }],
            videos: ['https://www.youtube.com/embed/SXQoB86AG3Y'],
            rating: 4.7
          },
          {
            _id: 'soft-skills',
            title: 'Soft Skills',
            description: 'Enhance communication, leadership, and professional skills.',
            instructor: 'SkillPath Team',
            level: 'Beginner',
            duration: 35,
            roadmap: ['Communication', 'Leadership', 'Teamwork', 'Time Management'],
            platforms: [{ name: 'LinkedIn Learning', url: 'https://www.linkedin.com/learning' }],
            videos: ['https://www.youtube.com/embed/0pNRWvXvsV8'],
            rating: 4.6
          }
        ]
        setCourses(fallbackCourses)
      } finally {
        setLoading(false)
      }
    }

    fetchCourses()
  }, [])

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-2">Explore Courses</h2>
          <p className="text-xl text-gray-600">
            Search and explore available courses. Click any card to view details.
          </p>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <label className="block text-sm font-medium text-gray-700 mb-2">Search Courses</label>
          <div className="relative">
            <input
              type="text"
              placeholder="Search by title..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
            />
            <span className="absolute right-3 top-3 text-gray-400">🔍</span>
          </div>
        </div>

        {loading && (
          <div className="text-center py-12">
            <div className="inline-block animate-spin">
              <div className="border-4 border-gray-300 border-t-indigo-600 rounded-full w-12 h-12"></div>
            </div>
            <p className="text-gray-600 mt-4">Loading courses...</p>
          </div>
        )}

        {error && !loading && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 mb-6">
            <p className="text-red-800 font-semibold">Error loading courses</p>
            <p className="text-red-600 text-sm mt-1">{error}</p>
          </div>
        )}

        {!loading && filteredCourses.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCourses.map((course) => (
              <CourseCard
                key={course._id}
                course={course}
                onSelect={handleCourseSelect}
                onQuiz={handleQuizClick}
              />
            ))}
          </div>
        )}

        {!loading && filteredCourses.length === 0 && !error && (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <div className="text-5xl mb-4">🔍</div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-2">No courses found</h3>
            <p className="text-gray-600 mb-6">Try a different search term to find a course.</p>
            <button
              onClick={() => setSearch('')}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition font-semibold"
            >
              Clear Search
            </button>
          </div>
        )}
      </main>
    </div>
  )
}
