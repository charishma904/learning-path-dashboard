import mongoose from 'mongoose'

const learningPathSchema = new mongoose.Schema({
  skillId: {
    type: String,
    required: true,
    unique: true,
    lowercase: true
  },
  skillName: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  },
  
  // Roadmap with different levels
  roadmap: {
    beginner: [{
      title: String,
      description: String,
      topics: [String],
      estimatedDays: Number
    }],
    intermediate: [{
      title: String,
      description: String,
      topics: [String],
      estimatedDays: Number
    }],
    advanced: [{
      title: String,
      description: String,
      topics: [String],
      estimatedDays: Number
    }]
  },

  // Learning platforms with resources
  platforms: {
    coursera: [{
      title: String,
      url: String,
      instructor: String,
      difficulty: String,
      duration: String
    }],
    udemy: [{
      title: String,
      url: String,
      instructor: String,
      price: String,
      rating: Number
    }],
    freeCodeCamp: [{
      title: String,
      url: String,
      duration: String,
      description: String
    }],
    youtube: [{
      title: String,
      youtubeId: String,
      channel: String,
      duration: String,
      description: String
    }]
  },

  // AI Tools for learning this skill
  aiTools: {
    chatgpt: {
      description: String,
      prompts: [String]
    },
    githubCopilot: {
      description: String,
      usage: String,
      tips: [String]
    },
    googleColab: {
      description: String,
      setup: String,
      tips: [String]
    }
  },

  // YouTube videos embedded
  videos: [{
    title: String,
    youtubeId: String,
    channel: String,
    description: String,
    level: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced']
    }
  }],

  // Project ideas for practice
  projects: [{
    title: String,
    description: String,
    difficulty: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced']
    },
    estimatedHours: Number,
    technologies: [String],
    resources: [String]
  }],

  createdAt: {
    type: Date,
    default: Date.now
  }
})

const LearningPath = mongoose.model('LearningPath', learningPathSchema)
export default LearningPath
