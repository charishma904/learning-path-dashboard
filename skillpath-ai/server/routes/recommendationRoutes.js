import express from 'express'
import { recommendLearningPath } from '../controllers/recommendationController.js'

const router = express.Router()

// Single endpoint for AI-style learning path recommendations
router.post('/', recommendLearningPath)

export default router
