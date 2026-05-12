import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { learningPathAPI } from '../services/api'

export default function LearningPath() {
  const { skillId } = useParams()
  const navigate = useNavigate()
  const [learningPath, setLearningPath] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [activeTab, setActiveTab] = useState('roadmap')

  useEffect(() => {
    fetchLearningPath()
  }, [skillId])

  const fetchLearningPath = async () => {
    try {
      setLoading(true)
      const response = await learningPathAPI.getBySkillId(skillId)
      setLearningPath(response.data.data)
      setError('')
    } catch (err) {
      setError('Learning path not found for this skill. Please check back soon!')
      console.error('Error fetching learning path:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin">
            <div className="border-4 border-gray-300 border-t-indigo-600 rounded-full w-12 h-12"></div>
          </div>
          <p className="text-gray-600 mt-4">Loading learning path...</p>
        </div>
      </div>
    )
  }

  if (error || !learningPath) {
    return (
      <div className="min-h-screen bg-gray-50 pt-20 px-4">
        <div className="max-w-7xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="mb-6 text-indigo-600 hover:text-indigo-700 font-semibold flex items-center"
          >
            ← Back
          </button>
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <p className="text-red-600 mb-4">{error}</p>
            <button
              onClick={() => navigate('/courses')}
              className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
            >
              Back to Courses
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <button
          onClick={() => navigate(-1)}
          className="mb-4 text-indigo-600 hover:text-indigo-700 font-semibold flex items-center"
        >
          ← Back
        </button>

        <div className="bg-gradient-to-r from-indigo-600 to-blue-600 rounded-lg shadow-lg p-8 text-white mb-8">
          <h1 className="text-4xl font-bold mb-2">{learningPath.skillName}</h1>
          <p className="text-indigo-100 text-lg mb-6">{learningPath.description}</p>
          <button
            onClick={() => navigate(`/quiz/${skillId}`)}
            className="bg-white text-indigo-600 px-6 py-2 rounded-lg hover:bg-gray-100 transition font-semibold inline-flex items-center gap-2"
          >
            📋 Take Quiz
          </button>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md mb-6 overflow-hidden">
          <div className="flex flex-wrap gap-0 border-b border-gray-200">
            {[
              { id: 'roadmap', label: '🗺️ Roadmap' },
              { id: 'platforms', label: '📚 Platforms' },
              { id: 'ai-tools', label: '🤖 AI Tools' },
              { id: 'videos', label: '🎥 Videos' },
              { id: 'projects', label: '💡 Projects' },
              { id: 'quiz', label: '📋 Quiz' }
            ].map((tab) => (
              tab.id === 'quiz' ? (
                <button
                  key={tab.id}
                  onClick={() => navigate(`/quiz/${skillId}`)}
                  className="px-4 py-3 font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50 transition"
                >
                  {tab.label}
                </button>
              ) : (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex-1 px-4 py-3 font-semibold transition ${
                    activeTab === tab.id
                      ? 'text-indigo-600 border-b-2 border-indigo-600 bg-indigo-50'
                      : 'text-gray-600 hover:text-gray-800'
                  }`}
                >
                  {tab.label}
                </button>
              )
            ))}
          </div>
        </div>

        {/* Tab Content */}

        {/* Roadmap Tab */}
        {activeTab === 'roadmap' && (
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { level: 'beginner', title: 'Beginner', icon: '🌱', color: 'from-green-400 to-green-600' },
              { level: 'intermediate', title: 'Intermediate', icon: '📈', color: 'from-yellow-400 to-orange-600' },
              { level: 'advanced', title: 'Advanced', icon: '🚀', color: 'from-purple-400 to-purple-600' }
            ].map((stage) => (
              <div key={stage.level} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                <div className={`bg-gradient-to-r ${stage.color} p-6 text-white`}>
                  <div className="text-4xl mb-2">{stage.icon}</div>
                  <h3 className="text-2xl font-bold">{stage.title}</h3>
                </div>
                <div className="p-6">
                  {learningPath.roadmap[stage.level]?.map((item, idx) => (
                    <div key={idx} className="mb-4 pb-4 border-b border-gray-200 last:border-b-0">
                      <h4 className="font-semibold text-gray-800 mb-2">{item.title}</h4>
                      <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                      {item.topics && item.topics.length > 0 && (
                        <div className="flex flex-wrap gap-2">
                          {item.topics.map((topic, tidx) => (
                            <span
                              key={tidx}
                              className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      )}
                      {item.estimatedDays && (
                        <p className="text-xs text-gray-500 mt-2">⏱️ ~{item.estimatedDays} days</p>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Platforms Tab */}
        {activeTab === 'platforms' && (
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { platform: 'coursera', title: 'Coursera', icon: '📖', color: 'from-blue-400 to-blue-600' },
              { platform: 'udemy', title: 'Udemy', icon: '🎓', color: 'from-purple-400 to-purple-600' },
              { platform: 'freeCodeCamp', title: 'freeCodeCamp', icon: '💻', color: 'from-green-400 to-green-600' },
              { platform: 'youtube', title: 'YouTube', icon: '▶️', color: 'from-red-400 to-red-600' }
            ].map((p) => (
              <div key={p.platform} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className={`bg-gradient-to-r ${p.color} p-4 text-white`}>
                  <h3 className="text-2xl font-bold flex items-center gap-2">
                    <span>{p.icon}</span>
                    {p.title}
                  </h3>
                </div>
                <div className="p-6 space-y-4">
                  {learningPath.platforms[p.platform]?.length > 0 ? (
                    learningPath.platforms[p.platform].map((course, idx) => (
                      <div key={idx} className="pb-4 border-b border-gray-200 last:border-b-0">
                        <h4 className="font-semibold text-gray-800 mb-2">{course.title}</h4>
                        {course.instructor && (
                          <p className="text-sm text-gray-600 mb-1">👨‍🏫 {course.instructor}</p>
                        )}
                        {course.channel && (
                          <p className="text-sm text-gray-600 mb-1">📺 {course.channel}</p>
                        )}
                        {course.duration && (
                          <p className="text-sm text-gray-600 mb-2">⏱️ {course.duration}</p>
                        )}
                        {course.url && (
                          <a
                            href={course.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-indigo-600 hover:text-indigo-700 font-semibold text-sm inline-flex items-center gap-1"
                          >
                            Visit Course →
                          </a>
                        )}
                        {course.rating && (
                          <p className="text-sm text-yellow-500 mt-2">⭐ {course.rating}/5</p>
                        )}
                        {course.price && (
                          <p className="text-sm text-green-600 font-semibold mt-2">{course.price}</p>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500 text-center py-4">No courses available yet</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* AI Tools Tab */}
        {activeTab === 'ai-tools' && (
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { tool: 'chatgpt', title: 'ChatGPT', icon: '💬', color: 'from-green-400 to-green-600' },
              { tool: 'githubCopilot', title: 'GitHub Copilot', icon: '🤖', color: 'from-gray-400 to-gray-600' },
              { tool: 'googleColab', title: 'Google Colab', icon: '🧬', color: 'from-orange-400 to-orange-600' }
            ].map((t) => (
              <div key={t.tool} className="bg-white rounded-lg shadow-md overflow-hidden">
                <div className={`bg-gradient-to-r ${t.color} p-4 text-white`}>
                  <h3 className="text-2xl font-bold flex items-center gap-2">
                    <span>{t.icon}</span>
                    {t.title}
                  </h3>
                </div>
                <div className="p-6">
                  {learningPath.aiTools[t.tool] ? (
                    <>
                      <p className="text-gray-700 mb-4">{learningPath.aiTools[t.tool].description}</p>
                      {learningPath.aiTools[t.tool].prompts && (
                        <>
                          <h4 className="font-semibold text-gray-800 mb-3">💡 Useful Prompts:</h4>
                          <ul className="space-y-2">
                            {learningPath.aiTools[t.tool].prompts.map((prompt, idx) => (
                              <li key={idx} className="text-sm text-gray-600 flex gap-2">
                                <span>•</span>
                                <span>{prompt}</span>
                              </li>
                            ))}
                          </ul>
                        </>
                      )}
                      {learningPath.aiTools[t.tool].usage && (
                        <>
                          <h4 className="font-semibold text-gray-800 mb-2 mt-4">📝 Usage:</h4>
                          <p className="text-sm text-gray-600">{learningPath.aiTools[t.tool].usage}</p>
                        </>
                      )}
                      {learningPath.aiTools[t.tool].setup && (
                        <>
                          <h4 className="font-semibold text-gray-800 mb-2 mt-4">⚙️ Setup:</h4>
                          <p className="text-sm text-gray-600">{learningPath.aiTools[t.tool].setup}</p>
                        </>
                      )}
                      {learningPath.aiTools[t.tool].tips && (
                        <>
                          <h4 className="font-semibold text-gray-800 mb-3 mt-4">💭 Tips:</h4>
                          <ul className="space-y-2">
                            {learningPath.aiTools[t.tool].tips.map((tip, idx) => (
                              <li key={idx} className="text-sm text-gray-600 flex gap-2">
                                <span>•</span>
                                <span>{tip}</span>
                              </li>
                            ))}
                          </ul>
                        </>
                      )}
                    </>
                  ) : (
                    <p className="text-gray-500 text-center">No data available</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Videos Tab */}
        {activeTab === 'videos' && (
          <div className="grid md:grid-cols-2 gap-6">
            {learningPath.videos && learningPath.videos.length > 0 ? (
              learningPath.videos.map((video, idx) => (
                <div key={idx} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition">
                  {/* Video Embed */}
                  <div className="relative w-full pt-[56.25%] bg-gray-900">
                    <iframe
                      src={`https://www.youtube.com/embed/${video.youtubeId}`}
                      className="absolute top-0 left-0 w-full h-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      title={video.title}
                    ></iframe>
                  </div>

                  {/* Video Info */}
                  <div className="p-4">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold mb-2 ${
                      video.level === 'beginner'
                        ? 'bg-green-100 text-green-800'
                        : video.level === 'intermediate'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-purple-100 text-purple-800'
                    }`}>
                      {video.level?.charAt(0).toUpperCase() + video.level?.slice(1)}
                    </span>
                    <h3 className="font-semibold text-gray-800 mb-2">{video.title}</h3>
                    {video.channel && <p className="text-sm text-gray-600 mb-2">📺 {video.channel}</p>}
                    {video.description && <p className="text-sm text-gray-600">{video.description}</p>}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center col-span-full py-8">No videos available yet</p>
            )}
          </div>
        )}

        {/* Projects Tab */}
        {activeTab === 'projects' && (
          <div className="space-y-4">
            {learningPath.projects && learningPath.projects.length > 0 ? (
              learningPath.projects.map((project, idx) => (
                <div key={idx} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-800">{project.title}</h3>
                      <p className="text-gray-600 mt-1">{project.description}</p>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-sm font-semibold whitespace-nowrap ml-4 ${
                      project.difficulty === 'beginner'
                        ? 'bg-green-100 text-green-800'
                        : project.difficulty === 'intermediate'
                        ? 'bg-yellow-100 text-yellow-800'
                        : 'bg-purple-100 text-purple-800'
                    }`}>
                      {project.difficulty?.charAt(0).toUpperCase() + project.difficulty?.slice(1)}
                    </span>
                  </div>

                  <div className="grid md:grid-cols-3 gap-4 mt-4">
                    {project.estimatedHours && (
                      <div className="text-sm">
                        <p className="text-gray-500 font-semibold">⏱️ Estimated Time</p>
                        <p className="text-gray-800">{project.estimatedHours} hours</p>
                      </div>
                    )}

                    {project.technologies && project.technologies.length > 0 && (
                      <div className="text-sm">
                        <p className="text-gray-500 font-semibold">🛠️ Technologies</p>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {project.technologies.map((tech, tidx) => (
                            <span key={tidx} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {project.resources && project.resources.length > 0 && (
                      <div className="text-sm">
                        <p className="text-gray-500 font-semibold">📖 Resources</p>
                        <ul className="mt-1 space-y-1">
                          {project.resources.slice(0, 2).map((resource, ridx) => (
                            <li key={ridx} className="text-gray-700 text-xs">• {resource}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-500 text-center py-8">No projects available yet</p>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
