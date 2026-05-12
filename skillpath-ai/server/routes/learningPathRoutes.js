import express from 'express'
import {
  getLearningPath,
  getAllLearningPaths,
  createLearningPath,
  updateLearningPath,
  deleteLearningPath
} from '../controllers/learningPathController.js'

const router = express.Router()

// Public routes
router.get('/:skillId', getLearningPath)
router.get('/', getAllLearningPaths)

// Admin routes (can add auth middleware later)
router.post('/', createLearningPath)
router.put('/:skillId', updateLearningPath)
router.delete('/:skillId', deleteLearningPath)

export default router
