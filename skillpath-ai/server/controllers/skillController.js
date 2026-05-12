import Skill from '../models/Skill.js'

// Get all skills with optional filtering
export const getSkills = async (req, res) => {
  try {
    const { search, category, difficulty } = req.query

    // Build filter object
    let filter = {}

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { tags: { $in: [new RegExp(search, 'i')] } }
      ]
    }

    if (category) {
      filter.category = category
    }

    if (difficulty) {
      filter.difficulty = difficulty
    }

    const skills = await Skill.find(filter).sort({ createdAt: -1 })

    res.status(200).json({
      success: true,
      count: skills.length,
      data: skills
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Error fetching skills'
    })
  }
}

// Get single skill by ID
export const getSkillById = async (req, res) => {
  try {
    const { id } = req.params
    const skill = await Skill.findById(id)

    if (!skill) {
      return res.status(404).json({
        success: false,
        error: 'Skill not found'
      })
    }

    res.status(200).json({
      success: true,
      data: skill
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Error fetching skill'
    })
  }
}

// Get all categories
export const getCategories = async (req, res) => {
  try {
    const categories = [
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
    ]

    res.status(200).json({
      success: true,
      data: categories
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Error fetching categories'
    })
  }
}

// Create new skill (Admin only - without auth for now)
export const createSkill = async (req, res) => {
  try {
    const { name, description, category, icon, difficulty, coursesCount, learners, rating, tags } = req.body

    // Validation
    if (!name || !description || !category) {
      return res.status(400).json({
        success: false,
        error: 'Please provide name, description, and category'
      })
    }

    // Check if skill already exists
    const existingSkill = await Skill.findOne({ name })
    if (existingSkill) {
      return res.status(409).json({
        success: false,
        error: 'Skill already exists'
      })
    }

    const skill = new Skill({
      name,
      description,
      category,
      icon: icon || '📚',
      difficulty: difficulty || 'Beginner',
      coursesCount: coursesCount || 0,
      learners: learners || 0,
      rating: rating || 4.5,
      tags: tags || []
    })

    await skill.save()

    res.status(201).json({
      success: true,
      message: 'Skill created successfully',
      data: skill
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Error creating skill'
    })
  }
}

// Update skill
export const updateSkill = async (req, res) => {
  try {
    const { id } = req.params
    const updates = req.body

    const skill = await Skill.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true
    })

    if (!skill) {
      return res.status(404).json({
        success: false,
        error: 'Skill not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Skill updated successfully',
      data: skill
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Error updating skill'
    })
  }
}

// Delete skill
export const deleteSkill = async (req, res) => {
  try {
    const { id } = req.params

    const skill = await Skill.findByIdAndDelete(id)

    if (!skill) {
      return res.status(404).json({
        success: false,
        error: 'Skill not found'
      })
    }

    res.status(200).json({
      success: true,
      message: 'Skill deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message || 'Error deleting skill'
    })
  }
}
