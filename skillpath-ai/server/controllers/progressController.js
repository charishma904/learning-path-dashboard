import Progress from '../models/Progress.js'

export const createOrUpdateProgress = async (req, res) => {
  try {
    const { userId } = req
    const { quizId, skill, skillName, difficulty, score, completion, passed } = req.body

    if (!userId) {
      return res.status(401).json({ success: false, error: 'Unauthorized' })
    }

    if (!quizId || !skill || !skillName || score == null || completion == null) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: quizId, skill, skillName, score, completion'
      })
    }

    const record = await Progress.findOneAndUpdate(
      { userId, quizId },
      {
        userId,
        quizId,
        skill: skill.toLowerCase(),
        skillName,
        difficulty,
        score,
        completion,
        passed: !!passed,
        updatedAt: new Date()
      },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    )

    res.status(200).json({
      success: true,
      data: record
    })
  } catch (error) {
    console.error('Error saving progress:', error)
    res.status(500).json({
      success: false,
      error: 'Server error while saving progress'
    })
  }
}

export const getProgressByUser = async (req, res) => {
  try {
    const { userId } = req
    const { userId: requestedUserId } = req.params

    if (!userId) {
      return res.status(401).json({ success: false, error: 'Unauthorized' })
    }

    if (requestedUserId !== userId) {
      return res.status(403).json({ success: false, error: 'Forbidden' })
    }

    const records = await Progress.find({ userId }).sort({ updatedAt: -1 })

    const summary = {
      totalQuizzes: records.length,
      completedSkills: records.filter(record => record.completion >= 100).length,
      averageScore: records.length
        ? Math.round(records.reduce((sum, record) => sum + record.score, 0) / records.length)
        : 0,
      overallCompletion: records.length
        ? Math.round(records.reduce((sum, record) => sum + record.completion, 0) / records.length)
        : 0
    }

    res.status(200).json({
      success: true,
      data: {
        records,
        summary
      }
    })
  } catch (error) {
    console.error('Error fetching progress:', error)
    res.status(500).json({
      success: false,
      error: 'Server error while fetching progress'
    })
  }
}
