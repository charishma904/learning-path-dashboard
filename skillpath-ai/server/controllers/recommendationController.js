// Controller responsible for generating a fake AI-powered learning path recommendation
// without relying on any external API services.

export const recommendLearningPath = (req, res) => {
  const { skill, level } = req.body || {}

  // Normalize input values for consistent condition handling.
  const normalizedSkill = typeof skill === 'string' ? skill.trim().toLowerCase() : ''
  const normalizedLevel = typeof level === 'string' ? level.trim().toLowerCase() : ''

  // Validate required inputs.
  if (!normalizedSkill || !normalizedLevel) {
    return res.status(400).json({
      success: false,
      error: 'Both skill and level are required fields. Please provide skill and level in the request body.'
    })
  }

  // Simulate AI thinking by delaying the response for one second.
  setTimeout(() => {
    let roadmap = []
    let nextSkill = ''
    let tools = []
    let message = ''

    // Generate the recommendation based on recognized skills.
    switch (normalizedSkill) {
      case 'deep learning':
        if (normalizedLevel === 'beginner') {
          roadmap = [
            'Learn Python fundamentals',
            'Study linear algebra and calculus basics',
            'Understand neural network building blocks',
            'Train your first feedforward model',
            'Explore basic deep learning libraries'
          ]
          nextSkill = 'Machine Learning'
          tools = ['Python', 'NumPy', 'TensorFlow', 'Google Colab']
          message = 'This beginner path gives you a strong foundation in Deep Learning by combining math, Python, and neural networks.'
        } else if (normalizedLevel === 'intermediate') {
          roadmap = [
            'Build convolutional neural networks (CNNs)',
            'Experiment with recurrent neural networks (RNNs)',
            'Train models on image and sequence data',
            'Complete practical DL projects',
            'Optimize models with transfer learning'
          ]
          nextSkill = 'Computer Vision'
          tools = ['Keras', 'PyTorch', 'Jupyter', 'Weights & Biases']
          message = 'Intermediate Deep Learning focuses on CNNs, RNNs, and real projects so you can turn theory into practice.'
        } else if (normalizedLevel === 'advanced') {
          roadmap = [
            'Study transformer architectures',
            'Build attention-based models',
            'Deploy models to production',
            'Scale inference with cloud services',
            'Explore LLM fine-tuning workflows'
          ]
          nextSkill = 'AI Product Engineering'
          tools = ['Hugging Face', 'Docker', 'AWS SageMaker', 'TensorFlow Serving']
          message = 'The advanced path prepares you for transformer-based systems and production-ready Deep Learning pipelines.'
        } else {
          roadmap = ['Choose beginner, intermediate or advanced level for Deep Learning recommendations']
          nextSkill = 'Deep Learning'
          tools = ['Python', 'TensorFlow', 'PyTorch']
          message = 'I need a valid level to provide the best Deep Learning learning path.'
        }
        break

      case 'web development':
        roadmap = [
          'Master HTML and CSS fundamentals',
          'Learn modern JavaScript patterns',
          'Build interactive UIs with React',
          'Create backend APIs with Node.js',
          'Persist data using MongoDB'
        ]
        nextSkill = 'Full Stack Development'
        tools = ['Visual Studio Code', 'React', 'Node.js', 'MongoDB', 'Git']
        message = 'This web development pathway covers the essential frontend and backend skills for building modern web apps.'
        break

      case 'data science':
        roadmap = [
          'Review statistics and probability',
          'Prepare data with pandas',
          'Visualize insights with Matplotlib and Seaborn',
          'Train predictive models',
          'Share results with dashboards'
        ]
        nextSkill = 'Machine Learning'
        tools = ['Python', 'pandas', 'scikit-learn', 'Jupyter Notebook']
        message = 'This pathway helps you analyze data end-to-end and build actionable machine learning solutions.'
        break

      case 'machine learning':
        roadmap = [
          'Understand supervised vs unsupervised learning',
          'Train regression and classification models',
          'Evaluate model performance',
          'Try ensemble methods',
          'Deploy simple ML services'
        ]
        nextSkill = 'Deep Learning'
        tools = ['scikit-learn', 'Python', 'Jupyter', 'Google Colab']
        message = 'This Machine Learning path is designed to turn statistics and models into practical engineering skills.'
        break

      case 'cloud computing':
        roadmap = [
          'Learn cloud fundamentals',
          'Deploy applications to a cloud provider',
          'Use managed databases and storage',
          'Implement CI/CD pipelines',
          'Monitor and scale your services'
        ]
        nextSkill = 'DevOps'
        tools = ['AWS', 'Docker', 'Terraform', 'GitHub Actions']
        message = 'The cloud path focuses on deploying and scaling applications using modern infrastructure tools.'
        break

      case 'cybersecurity':
        roadmap = [
          'Study network security basics',
          'Learn common vulnerabilities',
          'Explore secure coding practices',
          'Practice threat detection',
          'Build a security-aware workflow'
        ]
        nextSkill = 'Secure Software Engineering'
        tools = ['Wireshark', 'OWASP ZAP', 'Burp Suite', 'Kali Linux']
        message = 'This cybersecurity recommendation helps you build a secure engineering mindset from the ground up.'
        break

      default:
        roadmap = [
          'Clarify your selected skill',
          'Review foundational programming concepts',
          'Pick a practical project to build',
          'Choose the right tools for your learning path'
        ]
        nextSkill = 'Foundations of Learning'
        tools = ['Notion', 'Trello', 'Visual Studio Code', 'GitHub']
        message = `I don’t recognize "${skill}" yet, but this general recommendation will help you define a strong learning path.`
        break
    }

    return res.status(200).json({
      success: true,
      data: {
        roadmap,
        nextSkill,
        tools,
        message
      }
    })
  }, 1000)
}
