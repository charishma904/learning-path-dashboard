import mongoose from 'mongoose'

const courseSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true
    },
    description: {
      type: String,
      required: true
    },
    instructor: {
      type: String,
      required: true
    },
    level: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced'],
      default: 'Beginner'
    },
    duration: {
      type: Number,
      required: true // Duration in hours
    },
    topics: [String],
    roadmap: [String],
    platforms: [
      {
        name: String,
        url: String
      }
    ],
    videos: [String],
    tags: [String],
    image: String,
    rating: {
      type: Number,
      min: 0,
      max: 5,
      default: 0
    },
    enrolledCount: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
)

const Course = mongoose.model('Course', courseSchema)

export default Course
