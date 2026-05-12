import express from 'express'
import { createOrUpdateProgress, getProgressByUser } from '../controllers/progressController.js'
import { verifyToken } from '../middleware/auth.js'

const router = express.Router()

router.post('/', verifyToken, createOrUpdateProgress)
router.get('/:userId', verifyToken, getProgressByUser)

export default router
