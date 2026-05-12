import mongoose from 'mongoose'

const progressSchema = new mongoose.Schema({
  userId: {
    type: String,
    required: true,
    index: true
  },
  quizId: {
    type: String,
    required: true
  },
  skill: {
    type: String,
    required: true,
    lowercase: true
  },
  skillName: {
    type: String,
    required: true
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    required: true
  },
  score: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  completion: {
    type: Number,
    required: true,
    min: 0,
    max: 100
  },
  passed: {
    type: Boolean,
    default: false
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
})

progressSchema.index({ userId: 1, quizId: 1 }, { unique: true })

const Progress = mongoose.model('Progress', progressSchema)
export default Progress
