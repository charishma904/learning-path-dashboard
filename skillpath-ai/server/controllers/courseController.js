import Course from '../models/Course.js'
import Skill from '../models/Skill.js'

const COURSE_DETAILS = {
  'web-development': {
    title: 'Web Development',
    roadmap: ['HTML', 'CSS', 'JavaScript', 'Responsive Design', 'React', 'Node.js', 'APIs'],
    platforms: [
      { name: 'Udemy', url: 'https://www.udemy.com' },
      { name: 'Coursera', url: 'https://www.coursera.org' },
      { name: 'freeCodeCamp', url: 'https://www.freecodecamp.org' }
    ],
    videos: [
      'https://www.youtube.com/embed/3JluqTojuME',
      'https://www.youtube.com/embed/QFaFIcGhPoM'
    ]
  },
  'artificial-intelligence': {
    title: 'Artificial Intelligence',
    roadmap: ['Python', 'Statistics', 'Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision'],
    platforms: [
      { name: 'Udacity', url: 'https://www.udacity.com' },
      { name: 'Coursera', url: 'https://www.coursera.org' },
      { name: 'edX', url: 'https://www.edx.org' }
    ],
    videos: [
      'https://www.youtube.com/embed/bMknfKXIFA8',
      'https://www.youtube.com/embed/VbM1N1tZ8s0'
    ]
  }
}

function normalizeCourseName(name) {
  return name.replace(/-/g, ' ').trim().toLowerCase()
}

export const getCourses = async (req, res) => {
  try {
    let courses = await Course.find()
    
    // Seed default courses if database is empty
    if (courses.length === 0) {
      console.log('Seeding default courses...')
      
      const defaultCourses = [
        {
          title: 'Web Development',
          description: 'Learn to build modern websites and web applications from scratch.',
          instructor: 'SkillPath Team',
          level: 'Beginner',
          duration: 40,
          roadmap: ['HTML Fundamentals', 'CSS Styling', 'JavaScript Basics', 'Responsive Design', 'React Framework', 'Node.js Backend', 'Database Integration', 'Deployment'],
          platforms: [
            { name: 'Udemy', url: 'https://www.udemy.com' },
            { name: 'freeCodeCamp', url: 'https://www.freecodecamp.org' },
            { name: 'Coursera', url: 'https://www.coursera.org' }
          ],
          videos: [
            'https://www.youtube.com/embed/3JluqTojuME',
            'https://www.youtube.com/embed/QFaFIcGhPoM',
            'https://www.youtube.com/embed/yfoY53QXEnI'
          ],
          tags: ['web', 'frontend', 'backend'],
          rating: 4.5,
          enrolledCount: 1250
        },
        {
          title: 'App Development',
          description: 'Build mobile and desktop applications using modern frameworks.',
          instructor: 'SkillPath Team',
          level: 'Intermediate',
          duration: 50,
          roadmap: ['Programming Fundamentals', 'UI/UX Design', 'React Native', 'Flutter', 'State Management', 'API Integration', 'Testing', 'App Store Deployment'],
          platforms: [
            { name: 'Udacity', url: 'https://www.udacity.com' },
            { name: 'Udemy', url: 'https://www.udemy.com' },
            { name: 'Pluralsight', url: 'https://www.pluralsight.com' }
          ],
          videos: [
            'https://www.youtube.com/embed/0-S5a0eXPoc',
            'https://www.youtube.com/embed/35lXWvCuM8o'
          ],
          tags: ['mobile', 'app', 'react-native', 'flutter'],
          rating: 4.3,
          enrolledCount: 890
        },
        {
          title: 'Artificial Intelligence',
          description: 'Master AI concepts, machine learning, and deep learning techniques.',
          instructor: 'SkillPath Team',
          level: 'Advanced',
          duration: 60,
          roadmap: ['Python Programming', 'Statistics & Probability', 'Machine Learning Algorithms', 'Deep Learning', 'Neural Networks', 'Computer Vision', 'Natural Language Processing', 'AI Ethics'],
          platforms: [
            { name: 'Coursera', url: 'https://www.coursera.org' },
            { name: 'edX', url: 'https://www.edx.org' },
            { name: 'Udacity', url: 'https://www.udacity.com' }
          ],
          videos: [
            'https://www.youtube.com/embed/bMknfKXIFA8',
            'https://www.youtube.com/embed/VbM1N1tZ8s0'
          ],
          tags: ['ai', 'machine-learning', 'deep-learning'],
          rating: 4.7,
          enrolledCount: 2100
        },
        {
          title: 'Deep Learning',
          description: 'Dive deep into neural networks and advanced AI techniques.',
          instructor: 'SkillPath Team',
          level: 'Advanced',
          duration: 45,
          roadmap: ['Neural Network Basics', 'Convolutional Neural Networks', 'Recurrent Neural Networks', 'Transformers', 'GANs', 'Reinforcement Learning', 'Model Deployment'],
          platforms: [
            { name: 'Coursera', url: 'https://www.coursera.org' },
            { name: 'Udacity', url: 'https://www.udacity.com' },
            { name: 'fast.ai', url: 'https://www.fast.ai' }
          ],
          videos: [
            'https://www.youtube.com/embed/aircAruvnKk',
            'https://www.youtube.com/embed/6M5VXKLf4D4'
          ],
          tags: ['deep-learning', 'neural-networks', 'ai'],
          rating: 4.6,
          enrolledCount: 1500
        },
        {
          title: 'Data Structures & Algorithms',
          description: 'Master the fundamentals of DSA for coding interviews and efficient programming.',
          instructor: 'SkillPath Team',
          level: 'Intermediate',
          duration: 35,
          roadmap: ['Arrays & Strings', 'Linked Lists', 'Stacks & Queues', 'Trees & Graphs', 'Sorting Algorithms', 'Searching Algorithms', 'Dynamic Programming', 'Time Complexity Analysis'],
          platforms: [
            { name: 'LeetCode', url: 'https://leetcode.com' },
            { name: 'GeeksforGeeks', url: 'https://www.geeksforgeeks.org' },
            { name: 'Udemy', url: 'https://www.udemy.com' }
          ],
          videos: [
            'https://www.youtube.com/embed/5_5oE5lgrhw',
            'https://www.youtube.com/embed/RBSGKlAvoiM'
          ],
          tags: ['dsa', 'algorithms', 'coding-interviews'],
          rating: 4.4,
          enrolledCount: 1800
        },
        {
          title: 'Git & GitHub',
          description: 'Learn version control and collaboration with Git and GitHub.',
          instructor: 'SkillPath Team',
          level: 'Beginner',
          duration: 8,
          roadmap: ['Git Basics', 'Branching & Merging', 'GitHub Workflow', 'Pull Requests', 'Collaboration', 'Git Best Practices'],
          platforms: [
            { name: 'GitHub Learning Lab', url: 'https://lab.github.com' },
            { name: 'Udemy', url: 'https://www.udemy.com' },
            { name: 'freeCodeCamp', url: 'https://www.freecodecamp.org' }
          ],
          videos: [
            'https://www.youtube.com/embed/SWYqp7iY_Tc',
            'https://www.youtube.com/embed/RGOj5yH7evk'
          ],
          tags: ['git', 'github', 'version-control'],
          rating: 4.2,
          enrolledCount: 950
        },
        {
          title: 'Problem Solving',
          description: 'Develop critical thinking and problem-solving skills for programming.',
          instructor: 'SkillPath Team',
          level: 'Intermediate',
          duration: 25,
          roadmap: ['Problem Analysis', 'Algorithm Design', 'Code Optimization', 'Debugging Techniques', 'Competitive Programming', 'Interview Preparation'],
          platforms: [
            { name: 'LeetCode', url: 'https://leetcode.com' },
            { name: 'CodeChef', url: 'https://www.codechef.com' },
            { name: 'HackerRank', url: 'https://www.hackerrank.com' }
          ],
          videos: [
            'https://www.youtube.com/embed/PqzE9L-RBOQ',
            'https://www.youtube.com/embed/4tYoVx0QoN0'
          ],
          tags: ['problem-solving', 'algorithms', 'coding'],
          rating: 4.3,
          enrolledCount: 1200
        },
        {
          title: 'Software Development',
          description: 'Learn the complete software development lifecycle and best practices.',
          instructor: 'SkillPath Team',
          level: 'Intermediate',
          duration: 55,
          roadmap: ['Software Engineering Principles', 'Agile Methodology', 'Testing & QA', 'CI/CD', 'Code Reviews', 'Documentation', 'Project Management', 'Career Development'],
          platforms: [
            { name: 'Coursera', url: 'https://www.coursera.org' },
            { name: 'Udemy', url: 'https://www.udemy.com' },
            { name: 'Pluralsight', url: 'https://www.pluralsight.com' }
          ],
          videos: [
            'https://www.youtube.com/embed/Z56lGqbjJCk',
            'https://www.youtube.com/embed/0SARbwvhupQ'
          ],
          tags: ['software-engineering', 'agile', 'devops'],
          rating: 4.5,
          enrolledCount: 1350
        },
        {
          title: 'Soft Skills',
          description: 'Develop essential soft skills for career success in tech.',
          instructor: 'SkillPath Team',
          level: 'Beginner',
          duration: 20,
          roadmap: ['Communication Skills', 'Team Collaboration', 'Time Management', 'Leadership', 'Emotional Intelligence', 'Networking', 'Presentation Skills'],
          platforms: [
            { name: 'LinkedIn Learning', url: 'https://www.linkedin.com/learning' },
            { name: 'Coursera', url: 'https://www.coursera.org' },
            { name: 'Udemy', url: 'https://www.udemy.com' }
          ],
          videos: [
            'https://www.youtube.com/embed/HzGFRV0VVHQ',
            'https://www.youtube.com/embed/hMy5za-m5vc'
          ],
          tags: ['soft-skills', 'communication', 'leadership'],
          rating: 4.1,
          enrolledCount: 780
        }
      ]
      
      // Create and save courses
      const createdCourses = await Course.insertMany(defaultCourses)
      courses = createdCourses
      console.log(`Seeded ${createdCourses.length} default courses`)
    }
    
    res.json({
      success: true,
      data: courses,
      count: courses.length
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
}

export const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id)

    if (!course) {
      return res.status(404).json({
        message: 'Course not found'
      })
    }

    res.json(course)
  } catch (error) {
    res.status(500).json({
      message: error.message || 'Server error'
    })
  }
}

export const getCourseByName = async (req, res) => {
  try {
    const { courseName } = req.params
    const normalized = normalizeCourseName(courseName)

    // Check static map first
    const staticData = COURSE_DETAILS[courseName.toLowerCase()]
    if (staticData) {
      return res.json({
        success: true,
        data: staticData
      })
    }

    // Try to find course in database by title
    const course = await Course.findOne({
      title: { $regex: new RegExp(`^${normalized}$`, 'i') }
    })

    if (course) {
      return res.json({
        success: true,
        data: {
          title: course.title,
          roadmap: course.topics || [],
          platforms: [
            { name: 'Udemy', url: 'https://www.udemy.com' },
            { name: 'Coursera', url: 'https://www.coursera.org' },
            { name: 'freeCodeCamp', url: 'https://www.freecodecamp.org' }
          ],
          videos: [
            'https://www.youtube.com/embed/3JluqTojuME'
          ]
        }
      })
    }

    res.status(404).json({
      success: false,
      error: 'Course not found'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
}

export const createCourse = async (req, res) => {
  try {
    const course = new Course(req.body)
    await course.save()
    res.status(201).json({
      success: true,
      data: course
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    })
  }
}

export const updateCourse = async (req, res) => {
  try {
    const { id } = req.params
    const course = await Course.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true
    })
    
    if (!course) {
      return res.status(404).json({
        success: false,
        error: 'Course not found'
      })
    }
    
    res.json({
      success: true,
      data: course
    })
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    })
  }
}

export const deleteCourse = async (req, res) => {
  try {
    const { id } = req.params
    const course = await Course.findByIdAndDelete(id)
    
    if (!course) {
      return res.status(404).json({
        success: false,
        error: 'Course not found'
      })
    }
    
    res.json({
      success: true,
      message: 'Course deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    })
  }
}
