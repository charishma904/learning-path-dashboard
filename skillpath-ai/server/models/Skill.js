import mongoose from 'mongoose'

const skillSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true
    },
    description: {
      type: String,
      required: true
    },
    category: {
      type: String,
      enum: [
        'Web Development',
        'App Development',
        'Artificial Intelligence',
        'Deep Learning',
        'Programming Basics',
        'Data Structures & Algorithms',
        'Git & GitHub',
        'Problem Solving',
        'Software Development',
        'Soft Skills'
      ],
      required: true
    },
    icon: {
      type: String,
      default: '📚'
    },
    difficulty: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      default: 'Beginner'
    },
    coursesCount: {
      type: Number,
      default: 0
    },
    learners: {
      type: Number,
      default: 0
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 4.5
    },
    tags: [String],
    image: {
      type: String,
      default: ''
    }
  },
  {
    timestamps: true
  }
)

const Skill = mongoose.model('Skill', skillSchema)

export default Skill
