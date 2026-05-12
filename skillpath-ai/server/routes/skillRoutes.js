import express from 'express'
import {
  getSkills,
  getSkillById,
  getCategories,
  createSkill,
  updateSkill,
  deleteSkill
} from '../controllers/skillController.js'

const router = express.Router()

// Public routes
router.get('/', getSkills)
router.get('/categories', getCategories)
router.get('/:id', getSkillById)

// Admin routes (would require auth middleware in production)
router.post('/', createSkill)
router.put('/:id', updateSkill)
router.delete('/:id', deleteSkill)

export default router
