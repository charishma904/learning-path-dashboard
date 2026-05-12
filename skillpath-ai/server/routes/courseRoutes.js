import express from 'express'
import {
  getCourses,
  getCourseById,
  getCourseByName,
  createCourse,
  updateCourse,
  deleteCourse
} from '../controllers/courseController.js'

const router = express.Router()

// Course routes
router.get('/', getCourses)
router.get('/name/:courseName', getCourseByName)
router.get('/:id', getCourseById)
router.post('/', createCourse)
router.put('/:id', updateCourse)
router.delete('/:id', deleteCourse)

export default router
