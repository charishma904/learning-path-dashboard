import LearningPath from '../models/LearningPath.js'

// Get learning path by skill ID
export const getLearningPath = async (req, res) => {
  try {
    const { skillId } = req.params

    if (!skillId) {
      return res.status(400).json({
        success: false,
        error: 'Skill ID is required'
      })
    }

    const learningPath = await LearningPath.findOne({ skillId: skillId.toLowerCase() })

    if (!learningPath) {
      return res.status(404).json({
        success: false,
        error: 'Learning path not found for this skill'
      })
    }

    res.status(200).json({
      success: true,
      data: learningPath
    })
  } catch (error) {
    console.error('Error fetching learning path:', error)
    res.status(500).json({
      success: false,
      error: 'Server error while fetching learning path'
    })
  }
}

// Get all learning paths
export const getAllLearningPaths = async (req, res) => {
  try {
    const learningPaths = await LearningPath.find({})

    res.status(200).json({
      success: true,
      data: learningPaths
    })
  } catch (error) {
    console.error('Error fetching learning paths:', error)
    res.status(500).json({
      success: false,
      error: 'Server error while fetching learning paths'
    })
  }
}

// Create learning path (admin only)
export const createLearningPath = async (req, res) => {
  try {
    const { skillId, skillName, description, roadmap, platforms, aiTools, videos, projects } = req.body

    if (!skillId || !skillName) {
      return res.status(400).json({
        success: false,
        error: 'Skill ID and name are required'
      })
    }

    // Check if learning path already exists
    const existingPath = await LearningPath.findOne({ skillId: skillId.toLowerCase() })
    if (existingPath) {
      return res.status(400).json({
        success: false,
        error: 'Learning path already exists for this skill'
      })
    }

    const learningPath = new LearningPath({
      skillId: skillId.toLowerCase(),
      skillName,
      description,
      roadmap,
      platforms,
      aiTools,
      videos,
      projects
    })

    await learningPath.save()

    res.status(201).json({
      success: true,
      message: 'Learning path created successfully',
      data: learningPath
    })
  } catch (error) {
    console.error('Error creating learning path:', error)
    res.status(500).json({
      success: false,
      error: 'Server error while creating learning path'
    })
  }
}

// Update learning path
export const updateLearningPath = async (req, res) => {
  try {
    const { skillId } = req.params
    const updateData = req.body

    if (!skillId) {
      return res.status(400).json({
        success: false,
        error: 'Skill ID is required'
      })
    }

    const learningPath = await LearningPath.findOneAndUpdate(
      { skillId: skillId.toLowerCase() },
      updateData,
      { new: true, runValidators: true }
    )

    if (!learningPath) {
      return res.status(404).json({
        success: false,
        error: 'Learning path not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Learning path updated successfully',
      data: learningPath
    })
  } catch (error) {
    console.error('Error updating learning path:', error)
    res.status(500).json({
      success: false,
      error: 'Server error while updating learning path'
    })
  }
}

// Delete learning path
export const deleteLearningPath = async (req, res) => {
  try {
    const { skillId } = req.params

    if (!skillId) {
      return res.status(400).json({
        success: false,
        error: 'Skill ID is required'
      })
    }

    const learningPath = await LearningPath.findOneAndDelete({
      skillId: skillId.toLowerCase()
    })

    if (!learningPath) {
      return res.status(404).json({
        success: false,
        error: 'Learning path not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Learning path deleted successfully'
    })
  } catch (error) {
    console.error('Error deleting learning path:', error)
    res.status(500).json({
      success: false,
      error: 'Server error while deleting learning path'
    })
  }
}
