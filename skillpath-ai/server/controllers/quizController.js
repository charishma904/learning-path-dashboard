import Quiz from '../models/Quiz.js'
import Course from '../models/Course.js'
import Progress from '../models/Progress.js'
import { generateQuiz } from '../utils/generateQuiz.js'
import mongoose from 'mongoose'

const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id)

// Get quiz by course and difficulty
export const getQuiz = async (req, res) => {
  try {
    const { courseId, difficulty } = req.params

    if (!courseId || !difficulty) {
      return res.status(400).json({
        success: false,
        error: 'Course ID and difficulty level are required'
      })
    }

    if (!isValidObjectId(courseId)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid course ID format'
      })
    }

    const diff = difficulty.toLowerCase()
    if (!['easy', 'medium', 'hard'].includes(diff)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid difficulty level. Must be easy, medium, or hard'
      })
    }

    // Find quiz in database
    const quiz = await Quiz.findOne({ courseId, difficulty: diff }).populate('courseId')

    if (!quiz) {
      // Fallback: If not in DB, try to generate it (this shouldn't happen if seeded correctly)
      const course = await Course.findById(courseId)
      if (!course) {
        return res.status(404).json({
          success: false,
          error: 'Course not found'
        })
      }

      const questions = generateQuiz(course.title, diff)
      if (!questions || questions.length === 0) {
        return res.status(404).json({
          success: false,
          error: 'Quiz data not found for this course and difficulty'
        })
      }

      const quizData = {
        courseId: course._id,
        courseTitle: course.title,
        difficulty: diff,
        totalQuestions: questions.length,
        questions: questions.map((q, idx) => ({
          id: idx,
          question: q.question,
          options: q.options
        }))
      }

      return res.status(200).json({
        success: true,
        data: quizData
      })
    }

    // Return quiz from database
    const quizData = {
      courseId: quiz.courseId._id,
      courseTitle: quiz.courseId.title,
      difficulty: quiz.difficulty,
      totalQuestions: quiz.questions.length,
      questions: quiz.questions.map((q, idx) => ({
        id: idx,
        question: q.question,
        options: q.options
      }))
    }

    res.status(200).json({
      success: true,
      data: quizData
    })
  } catch (error) {
    console.error('Error fetching quiz:', error)
    res.status(500).json({
      success: false,
      error: 'Server error while fetching quiz'
    })
  }
}

// Get all quizzes
export const getAllQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find({}).populate('courseId')

    const quizzesData = quizzes.map(quiz => ({
      _id: quiz._id,
      courseId: quiz.courseId ? quiz.courseId._id : null,
      courseTitle: quiz.courseId ? quiz.courseId.title : 'Deleted Course',
      difficulty: quiz.difficulty,
      title: quiz.title,
      description: quiz.description,
      questionsCount: quiz.questions.length,
      totalPoints: quiz.totalPoints,
      passingScore: quiz.passingScore
    }))

    res.status(200).json({
      success: true,
      data: quizzesData
    })
  } catch (error) {
    console.error('Error fetching quizzes:', error)
    res.status(500).json({
      success: false,
      error: 'Server error while fetching quizzes'
    })
  }
}

// Get quizzes by course
export const getQuizzesBySkill = async (req, res) => {
  try {
    const { skill } = req.params // skill parameter is now treated as course title or ID

    if (!skill) {
      return res.status(400).json({
        success: false,
        error: 'Course identifier is required'
      })
    }

    let query = {}
    if (isValidObjectId(skill)) {
      query = { courseId: skill }
    } else {
      // Find course by title first
      const course = await Course.findOne({ title: { $regex: skill, $options: 'i' } })
      if (!course) {
        return res.status(404).json({
          success: false,
          error: 'Course not found'
        })
      }
      query = { courseId: course._id }
    }

    const quizzes = await Quiz.find(query).populate('courseId')

    if (!quizzes || quizzes.length === 0) {
      return res.status(404).json({
        success: false,
        error: 'No quizzes found for this course'
      })
    }

    const quizzesData = quizzes.map(quiz => ({
      _id: quiz._id,
      courseId: quiz.courseId._id,
      courseTitle: quiz.courseId.title,
      difficulty: quiz.difficulty,
      title: quiz.title,
      description: quiz.description,
      questionsCount: quiz.questions.length,
      totalPoints: quiz.totalPoints,
      passingScore: quiz.passingScore
    }))

    res.status(200).json({
      success: true,
      data: quizzesData
    })
  } catch (error) {
    console.error('Error fetching quizzes:', error)
    res.status(500).json({
      success: false,
      error: 'Server error while fetching quizzes'
    })
  }
}

// Submit quiz and calculate score
export const submitQuiz = async (req, res) => {
  try {
    const { courseId, difficulty, answers } = req.body

    if (!courseId || !difficulty || !answers || !Array.isArray(answers)) {
      return res.status(400).json({
        success: false,
        error: 'Course ID, difficulty level, and answers array are required'
      })
    }

    if (!isValidObjectId(courseId)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid course ID format'
      })
    }

    const diff = difficulty.toLowerCase()

    // Find quiz in database to get correct answers
    const quiz = await Quiz.findOne({ courseId, difficulty: diff }).populate('courseId')

    let questions
    let courseTitle

    if (!quiz) {
      // Fallback: If not in DB, regenerate (consistent with getQuiz)
      const course = await Course.findById(courseId)
      if (!course) {
        return res.status(404).json({
          success: false,
          error: 'Course not found'
        })
      }
      courseTitle = course.title
      const generatedQuestions = generateQuiz(course.title, diff)
      questions = generatedQuestions.map(q => ({
        question: q.question,
        options: q.options,
        correctAnswer: q.answer
      }))
    } else {
      questions = quiz.questions
      courseTitle = quiz.courseId.title
    }

    if (answers.length !== questions.length) {
      return res.status(400).json({
        success: false,
        error: `Expected ${questions.length} answers, but got ${answers.length}`
      })
    }

    // Calculate score
    let correctAnswers = 0
    const totalQuestions = questions.length
    const detailedResults = []

    questions.forEach((question, index) => {
      const userAnswerText = answers[index]
      const correctAnswer = question.correctAnswer
      const isCorrect = userAnswerText === correctAnswer

      if (isCorrect) {
        correctAnswers++
      }

      detailedResults.push({
        questionIndex: index,
        question: question.question,
        userAnswer: userAnswerText,
        correctAnswer: correctAnswer,
        options: question.options,
        isCorrect: isCorrect
      })
    })

    const totalScore = (correctAnswers / totalQuestions) * 100
    const passed = totalScore >= 60 // Passing score is 60%

    const resultData = {
      courseId: courseId,
      courseTitle: courseTitle,
      difficulty: diff,
      totalQuestions: totalQuestions,
      correctAnswers: correctAnswers,
      wrongAnswers: totalQuestions - correctAnswers,
      score: Math.round(totalScore),
      percentage: Math.round((correctAnswers / totalQuestions) * 100),
      passed: passed,
      passingScore: 60,
      difficultyLevel: diff,
      detailedResults: detailedResults
    }

    // Save progress if user is authenticated
    try {
      if (req.userId) {
        await Progress.findOneAndUpdate(
          { userId: req.userId, courseId: courseId, difficulty: diff },
          {
            userId: req.userId,
            courseId: courseId,
            courseTitle: courseTitle,
            difficulty: diff,
            score: resultData.score,
            percentage: resultData.percentage,
            passed: resultData.passed,
            updatedAt: new Date()
          },
          { new: true, upsert: true, setDefaultsOnInsert: true }
        )
      }
    } catch (saveError) {
      console.error('Error saving progress during quiz submit:', saveError)
    }

    res.status(200).json({
      success: true,
      data: resultData
    })
  } catch (error) {
    console.error('Error submitting quiz:', error)
    res.status(500).json({
      success: false,
      error: 'Server error while submitting quiz'
    })
  }
}

// Create quiz (admin only)
export const createQuiz = async (req, res) => {
  try {
    const { courseId, difficulty, title, description, questions, passingScore } = req.body

    if (!courseId || !difficulty || !title || !questions || questions.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: courseId, difficulty, title, questions'
      })
    }

    if (!isValidObjectId(courseId)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid courseId format'
      })
    }

    // Validate question format
    const validQuestions = questions.every(q => 
      q.question && q.options && q.options.length === 4 && q.correctAnswer !== undefined
    )

    if (!validQuestions) {
      return res.status(400).json({
        success: false,
        error: 'Invalid question format. Each question needs: question, 4 options, correctAnswer'
      })
    }

    const quiz = new Quiz({
      courseId,
      difficulty: difficulty.toLowerCase(),
      title,
      description,
      questions,
      passingScore: passingScore || 60
    })

    await quiz.save()

    res.status(201).json({
      success: true,
      message: 'Quiz created successfully',
      data: quiz
    })
  } catch (error) {
    console.error('Error creating quiz:', error)
    res.status(500).json({
      success: false,
      error: 'Server error while creating quiz'
    })
  }
}

// Update quiz
export const updateQuiz = async (req, res) => {
  try {
    const { quizId } = req.params
    const updateData = req.body

    if (!quizId) {
      return res.status(400).json({
        success: false,
        error: 'Quiz ID is required'
      })
    }

    const quiz = await Quiz.findByIdAndUpdate(
      quizId,
      updateData,
      { new: true, runValidators: true }
    )

    if (!quiz) {
      return res.status(404).json({
        success: false,
        error: 'Quiz not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Quiz updated successfully',
      data: quiz
    })
  } catch (error) {
    console.error('Error updating quiz:', error)
    res.status(500).json({
      success: false,
      error: 'Server error while updating quiz'
    })
  }
}

// Delete quiz
export const deleteQuiz = async (req, res) => {
  try {
    const { quizId } = req.params

    if (!quizId) {
      return res.status(400).json({
        success: false,
        error: 'Quiz ID is required'
      })
    }

    const quiz = await Quiz.findByIdAndDelete(quizId)

    if (!quiz) {
      return res.status(404).json({
        success: false,
        error: 'Quiz not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Quiz deleted successfully'
    })
  } catch (error) {
    console.error('Error deleting quiz:', error)
    res.status(500).json({
      success: false,
      error: 'Server error while deleting quiz'
    })
  }
}
