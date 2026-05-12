import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { quizAPI, coursesAPI } from '../services/api'

export default function Quiz() {
  const { courseId } = useParams()
  const navigate = useNavigate()
  
  const [step, setStep] = useState('difficulty') // difficulty, quiz, results
  const [selectedDifficulty, setSelectedDifficulty] = useState('')
  const [quiz, setQuiz] = useState(null)
  const [course, setCourse] = useState(null)
  const [answers, setAnswers] = useState({})
  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [results, setResults] = useState(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)

  // Fetch course details
  useEffect(() => {
    const fetchCourse = async () => {
      try {
        setLoading(true)
        const response = await coursesAPI.getById(courseId)
        if (response.data.success) {
          setCourse(response.data.data)
        }
      } catch (err) {
        console.error('Error fetching course:', err)
        setError('Failed to load course details.')
      } finally {
        setLoading(false)
      }
    }
    if (courseId) fetchCourse()
  }, [courseId])

  // Start quiz by fetching from API
  const handleStartQuiz = async () => {
    if (!selectedDifficulty) {
      setError('Please select a difficulty level')
      return
    }

    try {
      setLoading(true)
      setError('')
      
      const response = await quizAPI.getQuizByCourse(courseId, selectedDifficulty)
      
      if (response.data.success) {
        setQuiz(response.data.data)
        setAnswers({})
        setCurrentQuestionIndex(0)
        setStep('quiz')
      } else {
        setError(response.data.error || 'Failed to load quiz data.')
      }
    } catch (err) {
      console.error('Error loading quiz:', err)
      setError(err.response?.data?.error || 'Quiz not available for this course and difficulty.')
    } finally {
      setLoading(false)
    }
  }

  // Handle answer selection
  const handleAnswerSelect = (questionIndex, optionText) => {
    setAnswers(prev => ({
      ...prev,
      [questionIndex]: optionText
    }))
  }

  // Submit quiz to API
  const handleSubmitQuiz = async () => {
    const totalQuestions = quiz.questions.length
    const answeredCount = Object.keys(answers).length

    if (answeredCount !== totalQuestions) {
      setError(`Please answer all ${totalQuestions} questions before submitting.`)
      return
    }

    try {
      setSubmitting(true)
      setError('')

      // Convert answers object to ordered array
      const orderedAnswers = []
      for (let i = 0; i < totalQuestions; i++) {
        orderedAnswers.push(answers[i])
      }

      const response = await quizAPI.submitQuizByCourse(courseId, selectedDifficulty, orderedAnswers)
      
      if (response.data.success) {
        setResults(response.data.data)
        setStep('results')
      } else {
        setError(response.data.error || 'Failed to submit quiz.')
      }
    } catch (err) {
      console.error('Error submitting quiz:', err)
      setError(err.response?.data?.error || 'Failed to submit quiz results.')
    } finally {
      setSubmitting(false)
    }
  }

  // Reset quiz
  const handleRetakeQuiz = () => {
    setStep('difficulty')
    setResults(null)
    setAnswers({})
    setCurrentQuestionIndex(0)
    setError('')
  }

  // Loading State
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
        <div className="relative">
          <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
          <div className="mt-4 text-indigo-600 font-medium animate-pulse">Preparing your quiz...</div>
        </div>
      </div>
    )
  }

  // Step 1: Difficulty Selection
  if (step === 'difficulty') {
    return (
      <div className="min-h-screen bg-gray-50 pt-12 pb-12">
        <div className="max-w-3xl mx-auto px-4">
          <button
            onClick={() => navigate(-1)}
            className="mb-6 text-indigo-600 hover:text-indigo-700 font-semibold flex items-center transition-colors"
          >
            <span className="mr-2">←</span> Back to Course
          </button>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            <div className="bg-indigo-600 px-8 py-10 text-white">
              <h1 className="text-3xl font-bold mb-2">Course Knowledge Check</h1>
              <p className="text-indigo-100 text-lg">
                Course: <span className="font-semibold text-white">{course?.title || 'Loading...'}</span>
              </p>
            </div>

            <div className="p-8">
              {error && (
                <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded text-red-700 flex items-center">
                  <span className="mr-2">⚠️</span> {error}
                </div>
              )}

              <h2 className="text-xl font-bold text-gray-800 mb-6">Select Your Challenge Level</h2>
              <div className="grid sm:grid-cols-3 gap-4 mb-10">
                {[
                  { id: 'easy', label: 'Easy', icon: '🌱', desc: 'Fundamentals', color: 'indigo' },
                  { id: 'medium', label: 'Medium', icon: '📈', desc: 'Intermediate', color: 'indigo' },
                  { id: 'hard', label: 'Hard', icon: '🚀', desc: 'Advanced', color: 'indigo' }
                ].map((level) => (
                  <button
                    key={level.id}
                    onClick={() => setSelectedDifficulty(level.id)}
                    className={`relative p-6 rounded-xl border-2 transition-all duration-300 text-left group ${
                      selectedDifficulty === level.id
                        ? 'border-indigo-600 bg-indigo-50 ring-4 ring-indigo-50'
                        : 'border-gray-100 bg-gray-50 hover:border-indigo-200 hover:bg-white'
                    }`}
                  >
                    <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">{level.icon}</div>
                    <div className={`font-bold text-lg ${selectedDifficulty === level.id ? 'text-indigo-700' : 'text-gray-800'}`}>
                      {level.label}
                    </div>
                    <div className="text-sm text-gray-500">{level.desc}</div>
                    {selectedDifficulty === level.id && (
                      <div className="absolute top-3 right-3 w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-white text-xs">
                        ✓
                      </div>
                    )}
                  </button>
                ))}
              </div>

              <button
                onClick={handleStartQuiz}
                disabled={!selectedDifficulty}
                className="w-full bg-indigo-600 text-white py-4 rounded-xl hover:bg-indigo-700 transition-all font-bold text-lg shadow-lg hover:shadow-indigo-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Start Assessment
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Step 2: Active Quiz
  if (step === 'quiz' && quiz) {
    const question = quiz.questions[currentQuestionIndex]
    const totalQuestions = quiz.questions.length
    const answeredCount = Object.keys(answers).length
    const currentAnswer = answers[currentQuestionIndex]

    return (
      <div className="min-h-screen bg-gray-50 pt-8 pb-12">
        <div className="max-w-4xl mx-auto px-4">
          {/* Header & Progress */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{course?.title}</h2>
              <p className="text-gray-500 capitalize">{selectedDifficulty} Difficulty</p>
            </div>
            <div className="bg-white px-4 py-2 rounded-lg shadow-sm border border-gray-100 flex items-center gap-3">
              <div className="text-sm font-medium text-gray-600">Progress</div>
              <div className="w-32 bg-gray-200 rounded-full h-2">
                <div 
                  className="bg-indigo-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${(answeredCount / totalQuestions) * 100}%` }}
                ></div>
              </div>
              <div className="text-sm font-bold text-indigo-600">{answeredCount}/{totalQuestions}</div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100">
            {/* Question Progress Bar */}
            <div className="w-full bg-gray-100 h-1.5">
              <div 
                className="bg-indigo-600 h-1.5 transition-all duration-300"
                style={{ width: `${((currentQuestionIndex + 1) / totalQuestions) * 100}%` }}
              ></div>
            </div>

            <div className="p-8 md:p-12">
              <div className="flex items-center gap-2 mb-6">
                <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                  Question {currentQuestionIndex + 1}
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-10 leading-tight">
                {question.question}
              </h3>

              <div className="grid gap-4 mb-12">
                {question.options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleAnswerSelect(currentQuestionIndex, option)}
                    className={`group w-full text-left p-5 rounded-xl border-2 transition-all duration-200 flex items-center justify-between ${
                      currentAnswer === option
                        ? 'border-indigo-600 bg-indigo-50 shadow-md'
                        : 'border-gray-100 bg-gray-50 hover:border-indigo-200 hover:bg-white hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold transition-colors ${
                        currentAnswer === option ? 'bg-indigo-600 text-white' : 'bg-white text-gray-400 group-hover:text-indigo-600'
                      }`}>
                        {String.fromCharCode(65 + idx)}
                      </div>
                      <span className={`text-lg font-medium ${currentAnswer === option ? 'text-indigo-900' : 'text-gray-700'}`}>
                        {option}
                      </span>
                    </div>
                    {currentAnswer === option && (
                      <div className="w-6 h-6 bg-indigo-600 rounded-full flex items-center justify-center text-white">
                        ✓
                      </div>
                    )}
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between pt-8 border-t border-gray-100">
                <button
                  onClick={() => setCurrentQuestionIndex(prev => Math.max(0, prev - 1))}
                  disabled={currentQuestionIndex === 0}
                  className="px-6 py-3 text-gray-600 font-bold hover:text-gray-900 disabled:opacity-30 flex items-center gap-2 transition-colors"
                >
                  <span>←</span> Previous
                </button>

                {currentQuestionIndex === totalQuestions - 1 ? (
                  <button
                    onClick={handleSubmitQuiz}
                    disabled={answeredCount !== totalQuestions || submitting}
                    className="px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-lg hover:bg-indigo-700 hover:shadow-indigo-200 transition-all flex items-center gap-2 disabled:opacity-50"
                  >
                    {submitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        Submitting...
                      </>
                    ) : (
                      <>Finish Quiz ✨</>
                    )}
                  </button>
                ) : (
                  <button
                    onClick={() => setCurrentQuestionIndex(prev => Math.min(totalQuestions - 1, prev + 1))}
                    className="px-8 py-3 bg-gray-900 text-white rounded-xl font-bold shadow-lg hover:bg-black transition-all flex items-center gap-2"
                  >
                    Next Question <span>→</span>
                  </button>
                )}
              </div>

              {error && (
                <div className="mt-6 p-4 bg-red-50 text-red-600 rounded-lg text-sm font-medium border border-red-100 animate-shake">
                  {error}
                </div>
              )}
            </div>
          </div>

          {/* Quick Nav */}
          <div className="mt-8 bg-white p-6 rounded-2xl shadow-lg border border-gray-100">
            <h4 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">Question Map</h4>
            <div className="flex flex-wrap gap-2">
              {quiz.questions.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentQuestionIndex(idx)}
                  className={`w-10 h-10 rounded-lg font-bold transition-all ${
                    idx === currentQuestionIndex
                      ? 'bg-indigo-600 text-white scale-110 shadow-lg'
                      : answers[idx]
                      ? 'bg-green-100 text-green-700 hover:bg-green-200'
                      : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                  }`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Step 3: Results
  if (step === 'results' && results) {
    const { score, percentage, passed, correctAnswers, totalQuestions, detailedResults } = results

    return (
      <div className="min-h-screen bg-gray-50 pt-12 pb-20">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
            {/* Result Header */}
            <div className={`p-12 text-center text-white ${passed ? 'bg-gradient-to-br from-green-500 to-green-600' : 'bg-gradient-to-br from-red-500 to-red-600'}`}>
              <div className="inline-block p-4 bg-white/20 rounded-full mb-6 backdrop-blur-sm">
                <span className="text-6xl">{passed ? '🏆' : '💪'}</span>
              </div>
              <h2 className="text-4xl font-black mb-2">{passed ? 'Congratulations!' : 'Keep Pushing!'}</h2>
              <p className="text-xl opacity-90 mb-8">
                {passed ? "You've successfully mastered this level." : "You're getting there. Review and try again."}
              </p>
              
              <div className="flex justify-center gap-8 md:gap-16">
                <div>
                  <div className="text-5xl font-black">{score}%</div>
                  <div className="text-sm uppercase font-bold opacity-75">Your Score</div>
                </div>
                <div className="w-px bg-white/30"></div>
                <div>
                  <div className="text-5xl font-black">{correctAnswers}/{totalQuestions}</div>
                  <div className="text-sm uppercase font-bold opacity-75">Correct</div>
                </div>
              </div>
            </div>

            <div className="p-8 md:p-12">
              <div className="flex flex-col md:flex-row gap-6 mb-12">
                <button
                  onClick={handleRetakeQuiz}
                  className="flex-1 bg-indigo-600 text-white py-4 rounded-xl font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100"
                >
                  Try Again
                </button>
                <button
                  onClick={() => navigate('/courses')}
                  className="flex-1 bg-gray-100 text-gray-700 py-4 rounded-xl font-bold hover:bg-gray-200 transition-all"
                >
                  Explore More Courses
                </button>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-8">Review Your Answers</h3>
              <div className="space-y-6">
                {detailedResults.map((item, idx) => (
                  <div key={idx} className={`p-6 rounded-2xl border-2 transition-all ${item.isCorrect ? 'border-green-100 bg-green-50/30' : 'border-red-100 bg-red-50/30'}`}>
                    <div className="flex items-start gap-4">
                      <div className={`mt-1 w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center font-bold ${
                        item.isCorrect ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
                      }`}>
                        {item.isCorrect ? '✓' : '✕'}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-lg font-bold text-gray-800 mb-4">{idx + 1}. {item.question}</h4>
                        
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <div className="text-xs font-bold text-gray-400 uppercase mb-2">Your Answer</div>
                            <div className={`p-3 rounded-lg border ${item.isCorrect ? 'border-green-200 bg-white text-green-700' : 'border-red-200 bg-white text-red-700'}`}>
                              {item.userAnswer || 'No answer'}
                            </div>
                          </div>
                          {!item.isCorrect && (
                            <div>
                              <div className="text-xs font-bold text-gray-400 uppercase mb-2">Correct Answer</div>
                              <div className="p-3 rounded-lg border border-green-200 bg-white text-green-700">
                                {item.correctAnswer}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return null
}



