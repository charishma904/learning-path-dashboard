import { useEffect, useState } from 'react'
import { getAuthUser } from '../utils/auth'
import { progressAPI } from '../services/api'

export default function Progress() {
  const user = getAuthUser()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [progressData, setProgressData] = useState(null)

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        setLoading(true)
        if (!user?.id && !user?._id) {
          throw new Error('User not found')
        }

        const userId = user.id || user._id
        const response = await progressAPI.getByUser(userId)

        if (response.data.success) {
          setProgressData(response.data.data)
          setError('')
        }
      } catch (err) {
        setError(err.response?.data?.error || 'Could not load progress data')
        console.error('Progress load error:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchProgress()
  }, [user])

  const summary = progressData?.summary || {
    totalQuizzes: 0,
    completedSkills: 0,
    averageScore: 0,
    overallCompletion: 0
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col gap-6">
          <div className="bg-white rounded-xl shadow-md p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-wide text-indigo-600 font-semibold">Progress Tracker</p>
                <h1 className="text-4xl font-bold text-gray-900 mt-3">Hello, {user?.name || 'Learner'}</h1>
                <p className="text-gray-600 mt-2">Your quiz performance and completed skills are updated automatically.</p>
              </div>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {[
                  { label: 'Quizzes Completed', value: summary.totalQuizzes, accent: 'from-blue-500 to-indigo-500' },
                  { label: 'Skills Completed', value: summary.completedSkills, accent: 'from-green-500 to-teal-500' },
                  { label: 'Avg. Score', value: `${summary.averageScore}%`, accent: 'from-yellow-400 to-orange-500' },
                  { label: 'Overall Progress', value: `${summary.overallCompletion}%`, accent: 'from-purple-500 to-pink-500' }
                ].map((item) => (
                  <div key={item.label} className="rounded-2xl p-4 text-white bg-gradient-to-br shadow-sm" style={{ backgroundImage: `linear-gradient(135deg, ${item.accent})` }}>
                    <p className="text-sm font-medium opacity-90">{item.label}</p>
                    <p className="mt-3 text-3xl font-bold">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Skill-wise Performance</h2>
                <p className="text-gray-600 mt-1">Review completed quizzes and progress progress bars for each skill.</p>
              </div>
            </div>

            {loading ? (
              <div className="text-center py-16">
                <div className="inline-block animate-spin">
                  <div className="border-4 border-gray-300 border-t-indigo-600 rounded-full w-12 h-12"></div>
                </div>
                <p className="text-gray-600 mt-4">Loading progress...</p>
              </div>
            ) : error ? (
              <div className="text-center py-12">
                <p className="text-red-600 font-semibold">{error}</p>
              </div>
            ) : progressData?.records?.length ? (
              <div className="space-y-4">
                {progressData.records.map((record, idx) => (
                  <div key={idx} className="rounded-2xl border border-gray-200 p-6 bg-gray-50">
                    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                      <div>
                        <p className="text-sm text-gray-500 uppercase tracking-wide">{record.difficulty}</p>
                        <h3 className="text-xl font-semibold text-gray-900">{record.skillName}</h3>
                        <p className="text-gray-600 mt-1">Quiz Score: <span className="font-semibold">{record.score}%</span></p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Status</p>
                        <p className={`mt-1 font-semibold ${record.passed ? 'text-green-600' : 'text-red-600'}`}>
                          {record.passed ? 'Passed' : 'Needs Improvement'}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700">Completion</span>
                        <span className="text-sm font-semibold text-gray-900">{record.completion}%</span>
                      </div>
                      <div className="w-full h-3 rounded-full bg-gray-200 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${record.completion >= 80 ? 'bg-green-500' : record.completion >= 50 ? 'bg-yellow-500' : 'bg-red-500'}`}
                          style={{ width: `${record.completion}%` }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 bg-gray-50 rounded-2xl">
                <p className="text-gray-600 text-lg">No progress has been recorded yet.</p>
                <p className="text-gray-500 mt-2">Take a quiz from the Courses page to begin tracking your performance.</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}
