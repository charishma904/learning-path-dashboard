import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { coursesAPI } from '../services/api'

export default function CourseDetails() {
  const { id } = useParams()
  const [course, setCourse] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setLoading(true)
        setError('')
        const response = await coursesAPI.getById(id)
        console.log('CourseDetails API response:', response.data)
        setCourse(response.data)
      } catch (err) {
        console.error('CourseDetails fetch error:', err)
        setError(err.response?.data?.message || 'Course not found')
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      fetchCourse()
    }
  }, [id])

  const coursePlatforms = Array.isArray(course?.platforms) ? course.platforms : []
  const courseVideos = Array.isArray(course?.videos) ? course.videos : []
  const courseRoadmap = Array.isArray(course?.roadmap) ? course.roadmap : []

  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-12">
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">{course?.title || 'Course Details'}</h1>
            <p className="text-gray-600 mt-2">Smart learning path and resources for {course?.title || 'this course'}</p>
          </div>
          <Link to="/explore" className="text-indigo-600 font-semibold hover:text-indigo-800">
            Back to Explore
          </Link>
        </div>

        {loading ? (
          <div className="text-center py-16">
            <div className="inline-block animate-spin">
              <div className="border-4 border-gray-300 border-t-indigo-600 rounded-full w-12 h-12"></div>
            </div>
            <p className="text-gray-600 mt-4">Loading course details...</p>
          </div>
        ) : error ? (
          <div className="bg-red-50 border border-red-200 rounded-lg p-8">
            <h2 className="text-xl font-semibold text-red-800 mb-2">{error}</h2>
            <p className="text-red-700">Try another course from the Explore page.</p>
          </div>
        ) : (
          <div className="space-y-8">
            <section className="bg-white rounded-xl shadow-md p-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Roadmap</h2>
              {courseRoadmap.length > 0 ? (
                <ul className="space-y-3 list-disc list-inside text-gray-700">
                  {courseRoadmap.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ul>
              ) : (
                <p className="text-gray-600">No roadmap is available for this course yet.</p>
              )}
            </section>

            <section className="bg-white rounded-xl shadow-md p-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Best Platforms</h2>
              {coursePlatforms.length > 0 ? (
                <ul className="list-disc list-inside text-gray-700 space-y-2">
                  {coursePlatforms.map((platform, index) => {
                    const name = typeof platform === 'string' ? platform : platform.name || 'Platform'
                    const url = typeof platform === 'string' ? null : platform.url
                    return (
                      <li key={index}>
                        {url ? (
                          <a href={url} target="_blank" rel="noreferrer" className="text-indigo-600 hover:underline">
                            {name}
                          </a>
                        ) : (
                          name
                        )}
                      </li>
                    )
                  })}
                </ul>
              ) : (
                <p className="text-gray-600">No recommended platforms are available yet.</p>
              )}
            </section>

            <section className="bg-white rounded-xl shadow-md p-8">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">Recommended Videos</h2>
              {courseVideos.length > 0 ? (
                <div className="space-y-6">
                  {courseVideos.map((videoUrl, index) => (
                    <div key={index} className="aspect-video rounded-xl overflow-hidden border border-gray-200">
                      <iframe
                        src={videoUrl}
                        title={`video-${index}`}
                        width="400"
                        height="250"
                        allowFullScreen
                        className="w-full h-full"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-600">No videos are available for this course yet.</p>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  )
}
