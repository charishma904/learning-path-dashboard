import express from 'express'
import { verifyToken, optionalAuth } from '../middleware/auth.js'
import {
  getQuiz,
  getAllQuizzes,
  getQuizzesBySkill,
  submitQuiz,
  createQuiz,
  updateQuiz,
  deleteQuiz
} from '../controllers/quizController.js'

const router = express.Router()

// More specific routes first (to prevent /:courseId/:difficulty from matching /all or /skill/*)
router.get('/all', getAllQuizzes)
router.get('/skill/:skill', getQuizzesBySkill)

// New course-based route: GET /api/quiz/:courseId/:difficulty
router.get('/:courseId/:difficulty', getQuiz)

// Legacy skill-based route (keeping for backward compatibility)
router.get('/', getQuiz)

// Protected routes
router.post('/submit', optionalAuth, submitQuiz)

// Admin routes (can add auth middleware later)
router.post('/', createQuiz)
router.put('/:quizId', updateQuiz)
router.delete('/:quizId', deleteQuiz)

export default router
