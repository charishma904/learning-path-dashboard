import { useState } from 'react'
import axios from 'axios'

export default function AIRecommendation() {
  const [skill, setSkill] = useState('')
  const [level, setLevel] = useState('beginner')
  const [response, setResponse] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleGetRecommendation = async () => {
    if (!skill.trim()) {
      setError('Please enter a skill')
      return
    }

    setLoading(true)
    setError('')
    setResponse(null)

    try {
      const res = await axios.post('http://localhost:5000/api/ai/recommend', {
        skill: skill.trim(),
        level: level
      })

      if (res.data.success) {
        setResponse(res.data.data)
      } else {
        setError('Failed to get recommendation')
      }
    } catch (err) {
      setError('Error calling AI API. Please try again.')
      console.error('AI API error:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">AI Learning Path Recommendation</h2>

      <div className="space-y-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Skill</label>
          <input
            type="text"
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
            placeholder="Enter skill, e.g., Deep Learning"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Level</label>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="beginner">Beginner</option>
            <option value="intermediate">Intermediate</option>
            <option value="advanced">Advanced</option>
          </select>
        </div>
      </div>

      <button
        onClick={handleGetRecommendation}
        disabled={loading}
        className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? 'Getting Recommendation...' : 'Get AI Recommendation'}
      </button>

      {error && (
        <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-800">{error}</p>
        </div>
      )}

      {response && (
        <div className="mt-6 space-y-4">
          {/* Message */}
          <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-800 mb-2">AI Message</h3>
            <p className="text-blue-700">{response.message}</p>
          </div>

          {/* Roadmap */}
          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <h3 className="text-lg font-semibold text-green-800 mb-2">Learning Roadmap</h3>
            <ul className="list-disc list-inside space-y-1 text-green-700">
              {response.roadmap.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ul>
          </div>

          {/* Next Skill */}
          <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
            <h3 className="text-lg font-semibold text-purple-800 mb-2">Next Recommended Skill</h3>
            <p className="text-purple-700">{response.nextSkill}</p>
          </div>

          {/* Tools */}
          <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
            <h3 className="text-lg font-semibold text-yellow-800 mb-2">Recommended Tools</h3>
            <div className="flex flex-wrap gap-2">
              {response.tools.map((tool, index) => (
                <span
                  key={index}
                  className="bg-yellow-200 text-yellow-800 px-3 py-1 rounded-full text-sm"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}