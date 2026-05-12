import mongoose from 'mongoose'

const questionSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true
  },
  options: {
    type: [String],
    required: true,
    validate: {
      validator: function(v) {
        return v && v.length === 4
      },
      message: 'Options must have exactly 4 choices'
    }
  },
  correctAnswer: {
    type: String,
    required: true
  },
  explanation: String
}, { _id: false })

const quizSchema = new mongoose.Schema({
  courseId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    required: true
  },
  title: {
    type: String,
    required: true
  },
  description: String,
  questions: {
    type: [questionSchema],
    required: true,
    validate: {
      validator: function(v) {
        return v && v.length > 0
      },
      message: 'Quiz must have at least one question'
    }
  },
  passingScore: {
    type: Number,
    default: 60
  },
  totalPoints: {
    type: Number,
    default: function() {
      return this.questions.length * 10
    }
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
})

// Ensure one quiz per course per difficulty
quizSchema.index({ courseId: 1, difficulty: 1 }, { unique: true })

const Quiz = mongoose.model('Quiz', quizSchema)
export default Quiz
