import express from 'express'
import { recommendLearningPath } from '../controllers/recommendationController.js'

const router = express.Router()

// POST route for AI learning path recommendations
router.post('/recommend', recommendLearningPath)

export default router