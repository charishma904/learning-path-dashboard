import axios from 'axios'

const API_BASE_URL = 'http://localhost:5000/api'

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  }
})

// Add token to request headers if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
}, (error) => {
  return Promise.reject(error)
})

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLoginRequest = error.config?.url?.endsWith('/auth/login')

    if (error.response?.status === 401 && !isLoginRequest) {
      // Token expired or invalid - logout for protected requests only
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// Auth API calls
export const authAPI = {
  signup: (name, email, password, passwordConfirm) =>
    api.post('/auth/signup', { name, email, password, passwordConfirm }),

  login: (email, password) =>
    api.post('/auth/login', { email, password }),

  getCurrentUser: () =>
    api.get('/auth/me')
}

// Courses API calls
export const coursesAPI = {
  getAll: () =>
    api.get('/courses'),

  getById: (id) =>
    api.get(`/courses/${id}`),

  getByName: (courseName) =>
    api.get(`/courses/name/${courseName}`),

  create: (courseData) =>
    api.post('/courses', courseData),

  update: (id, courseData) =>
    api.put(`/courses/${id}`, courseData),

  delete: (id) =>
    api.delete(`/courses/${id}`)
}

// Skills API calls
export const skillsAPI = {
  getAll: (search, category, difficulty) => {
    let query = ''
    if (search) query += `?search=${search}`
    if (category) query += `${query ? '&' : '?'}category=${category}`
    if (difficulty) query += `${query ? '&' : '?'}difficulty=${difficulty}`
    return api.get(`/skills${query}`)
  },

  getById: (id) =>
    api.get(`/skills/${id}`),

  getCategories: () =>
    api.get('/skills/categories'),

  create: (skillData) =>
    api.post('/skills', skillData),

  update: (id, skillData) =>
    api.put(`/skills/${id}`, skillData),

  delete: (id) =>
    api.delete(`/skills/${id}`)
}

// Learning Path API calls
export const learningPathAPI = {
  getBySkillId: (skillId) =>
    api.get(`/learning-path/${skillId}`),

  getAll: () =>
    api.get('/learning-path'),

  create: (learningPathData) =>
    api.post('/learning-path', learningPathData),

  update: (skillId, learningPathData) =>
    api.put(`/learning-path/${skillId}`, learningPathData),

  delete: (skillId) =>
    api.delete(`/learning-path/${skillId}`)
}

// Quiz API calls
export const quizAPI = {
  // New course-based methods
  getQuizByCourse: (courseId, difficulty) =>
    api.get(`/quiz/${courseId}/${difficulty}`),

  submitQuizByCourse: (courseId, difficulty, answers) =>
    api.post('/quiz/submit', { courseId, difficulty, answers }),

  // Legacy skill-based methods (for backward compatibility)
  getQuiz: (skill, difficulty) => {
    let query = `?skill=${skill}`
    if (difficulty) query += `&difficulty=${difficulty}`
    return api.get(`/quiz${query}`)
  },

  getAllQuizzes: () =>
    api.get('/quiz/all'),

  getQuizzesBySkill: (skill) =>
    api.get(`/quiz/skill/${skill}`),

  submitQuiz: (quizId, answers) =>
    api.post('/quiz/submit', { quizId, answers }),

  create: (quizData) =>
    api.post('/quiz', quizData),

  update: (quizId, quizData) =>
    api.put(`/quiz/${quizId}`, quizData),

  delete: (quizId) =>
    api.delete(`/quiz/${quizId}`)
}

// Progress API calls
export const progressAPI = {
  create: (progressData) =>
    api.post('/progress', progressData),

  getByUser: (userId) =>
    api.get(`/progress/${userId}`)
}

export default api
