/**
 * Quiz Question Generator
 * Generates contextual quiz questions based on course title and difficulty level
 */

const quizDatabase = {
  'Web Development': {
    easy: [
      {
        question: 'What does HTML stand for?',
        options: ['Hyper Text Markup Language', 'High Text Machine Language', 'Hyperlinks and Text Mark Language', 'Home Tool Markup Language'],
        answer: 'Hyper Text Markup Language'
      },
      {
        question: 'Which tag is used to create a link in HTML?',
        options: ['<link>', '<a>', '<href>', '<url>'],
        answer: '<a>'
      },
      {
        question: 'What does CSS stand for?',
        options: ['Cascading Style Sheets', 'Color Style System', 'Computer Style Sheets', 'Creative Style Script'],
        answer: 'Cascading Style Sheets'
      },
      {
        question: 'Which of these is a valid CSS property?',
        options: ['color', 'bgcolor', 'fontcolor', 'textcolor'],
        answer: 'color'
      },
      {
        question: 'What is JavaScript used for?',
        options: ['Adding interactivity and dynamic behavior to web pages', 'Styling web pages', 'Creating databases', 'Managing server files'],
        answer: 'Adding interactivity and dynamic behavior to web pages'
      },
      {
        question: 'Which element represents the main content of a page?',
        options: ['<main>', '<content>', '<body>', '<page>'],
        answer: '<main>'
      },
      {
        question: 'What is the correct syntax for a comment in CSS?',
        options: ['/* comment */', '// comment', '<!-- comment -->', '# comment'],
        answer: '/* comment */'
      },
      {
        question: 'Which HTML attribute is used for styling?',
        options: ['class', 'design', 'format', 'style'],
        answer: 'class'
      },
      {
        question: 'What does the <div> tag do?',
        options: ['Defines a division or section in a document', 'Divides content into pages', 'Creates a division line', 'Divides text color'],
        answer: 'Defines a division or section in a document'
      },
      {
        question: 'Which is NOT a valid HTML heading tag?',
        options: ['<h7>', '<h1>', '<h3>', '<h6>'],
        answer: '<h7>'
      },
      {
        question: 'What is the purpose of responsive design?',
        options: ['To make websites work well on all screen sizes', 'To make websites faster', 'To add more animations', 'To reduce file size'],
        answer: 'To make websites work well on all screen sizes'
      },
      {
        question: 'Which framework is used for responsive CSS design?',
        options: ['Bootstrap', 'Node.js', 'Express', 'MongoDB'],
        answer: 'Bootstrap'
      },
      {
        question: 'What is the box model in CSS?',
        options: ['Margin, border, padding, and content', 'Size, color, and position', 'Width, height, and depth', 'Font, size, and weight'],
        answer: 'Margin, border, padding, and content'
      },
      {
        question: 'Which is the correct way to link an external CSS file?',
        options: ['<link href="style.css" rel="stylesheet">', '<css href="style.css">', '<style href="style.css">', '<link style="style.css">'],
        answer: '<link href="style.css" rel="stylesheet">'
      },
      {
        question: 'What does the z-index property control?',
        options: ['Stacking order of elements', 'Zoom level', 'Element size', 'Element rotation'],
        answer: 'Stacking order of elements'
      },
      {
        question: 'Which method in JavaScript adds an element to the end of an array?',
        options: ['push()', 'add()', 'append()', 'insert()'],
        answer: 'push()'
      },
      {
        question: 'What is a pixel in web design?',
        options: ['The smallest unit of display on a screen', 'A type of image format', 'A measurement of internet speed', 'A web browser component'],
        answer: 'The smallest unit of display on a screen'
      },
      {
        question: 'Which HTML tag defines a table row?',
        options: ['<tr>', '<row>', '<td>', '<table>'],
        answer: '<tr>'
      },
      {
        question: 'What is the purpose of alt text in images?',
        options: ['Describes the image for accessibility and SEO', 'Replaces the image file', 'Adds alternative styling', 'Improves image quality'],
        answer: 'Describes the image for accessibility and SEO'
      },
      {
        question: 'Which property centers an element horizontally in CSS?',
        options: ['margin: auto', 'text-align: center', 'alignment: center', 'center: true'],
        answer: 'margin: auto'
      }
    ],
    medium: [
      {
        question: 'Explain the difference between block and inline elements.',
        options: [
          'Block elements take full width, inline elements only take necessary width',
          'Block elements are used for text, inline for images',
          'Block elements are faster, inline are slower',
          'No difference, they are the same'
        ],
        answer: 'Block elements take full width, inline elements only take necessary width'
      },
      {
        question: 'What is event delegation in JavaScript?',
        options: [
          'Assigning an event handler to a parent element to handle events from child elements',
          'Delegating events to multiple handlers',
          'Removing event listeners',
          'Creating new events programmatically'
        ],
        answer: 'Assigning an event handler to a parent element to handle events from child elements'
      },
      {
        question: 'How do CSS media queries work?',
        options: [
          'They apply CSS rules based on device characteristics like screen size',
          'They query a media database',
          'They add media files to the page',
          'They control media playback'
        ],
        answer: 'They apply CSS rules based on device characteristics like screen size'
      },
      {
        question: 'What is the difference between var, let, and const in JavaScript?',
        options: [
          'var is function-scoped, let and const are block-scoped; const cannot be reassigned',
          'var is newer than let and const',
          'let and const are the same as var',
          'const is for constants only, var and let are identical'
        ],
        answer: 'var is function-scoped, let and const are block-scoped; const cannot be reassigned'
      },
      {
        question: 'What is DOM manipulation?',
        options: [
          'Using JavaScript to change HTML elements and their properties',
          'Moving files on a server',
          'Creating databases',
          'Manipulating image data'
        ],
        answer: 'Using JavaScript to change HTML elements and their properties'
      },
      {
        question: 'How does flexbox help with layout?',
        options: [
          'It provides a one-dimensional layout method with flexible sizing and alignment',
          'It makes websites faster',
          'It replaces CSS entirely',
          'It only works on mobile devices'
        ],
        answer: 'It provides a one-dimensional layout method with flexible sizing and alignment'
      },
      {
        question: 'What is the difference between == and === in JavaScript?',
        options: [
          '=== checks both value and type, == only checks value and performs type coercion',
          'They are exactly the same',
          '== is newer than ===',
          '=== is for numbers only'
        ],
        answer: '=== checks both value and type, == only checks value and performs type coercion'
      },
      {
        question: 'What is CSS Grid used for?',
        options: [
          'Creating two-dimensional layouts with rows and columns',
          'Creating grid-shaped images',
          'Storing data in grids',
          'Drawing lines on web pages'
        ],
        answer: 'Creating two-dimensional layouts with rows and columns'
      },
      {
        question: 'How do async/await work in JavaScript?',
        options: [
          'They simplify handling asynchronous operations by making code look synchronous',
          'They make code run in the background',
          'They are the same as .then()',
          'They stop code execution'
        ],
        answer: 'They simplify handling asynchronous operations by making code look synchronous'
      },
      {
        question: 'What is semantic HTML?',
        options: [
          'Using HTML elements that clearly describe their meaning and content',
          'HTML that is easy to understand',
          'Using HTML only for meaning, not for styling',
          'HTML version 5'
        ],
        answer: 'Using HTML elements that clearly describe their meaning and content'
      },
      {
        question: 'What is a promise in JavaScript?',
        options: [
          'An object representing the eventual completion of an asynchronous operation',
          'A guarantee that code will always work',
          'A function that returns nothing',
          'A way to store variables'
        ],
        answer: 'An object representing the eventual completion of an asynchronous operation'
      },
      {
        question: 'How do you prevent default browser behavior?',
        options: [
          'Using event.preventDefault()', 'Using return false', 'Deleting the event', 'Creating a new event'],
        answer: 'Using event.preventDefault()'
      },
      {
        question: 'What is the purpose of the viewport meta tag?',
        options: [
          'To control viewport dimensions and scaling on mobile devices',
          'To create a new viewport',
          'To hide content',
          'To add metadata to images'
        ],
        answer: 'To control viewport dimensions and scaling on mobile devices'
      },
      {
        question: 'How does CSS Cascade work?',
        options: [
          'Later styles override earlier ones; specificity and importance determine precedence',
          'All styles are applied equally',
          'Only the first style is used',
          'Styles are applied randomly'
        ],
        answer: 'Later styles override earlier ones; specificity and importance determine precedence'
      },
      {
        question: 'What is the purpose of transforms in CSS?',
        options: [
          'To modify the size, shape, position, and rotation of elements without affecting layout flow',
          'To change element colors',
          'To add text effects',
          'To control timing'
        ],
        answer: 'To modify the size, shape, position, and rotation of elements without affecting layout flow'
      },
      {
        question: 'What is JSON?',
        options: [
          'JavaScript Object Notation, a lightweight data format for exchanging data',
          'A JavaScript library',
          'A type of HTML element',
          'A CSS property'
        ],
        answer: 'JavaScript Object Notation, a lightweight data format for exchanging data'
      },
      {
        question: 'How do closures work in JavaScript?',
        options: [
          'A function has access to variables from its outer scope even after the outer function returns',
          'Functions that immediately stop',
          'Functions that close a file or connection',
          'Functions that cannot be called'
        ],
        answer: 'A function has access to variables from its outer scope even after the outer function returns'
      },
      {
        question: 'What does the "this" keyword refer to in JavaScript?',
        options: [
          'The object it is called on; depends on execution context',
          'The current function name',
          'The window object always',
          'The previous variable'
        ],
        answer: 'The object it is called on; depends on execution context'
      },
      {
        question: 'What is the difference between margin and padding?',
        options: [
          'Margin is outside the border, padding is inside',
          'Margin is for text, padding is for images',
          'They are the same thing',
          'Padding is outside, margin is inside'
        ],
        answer: 'Margin is outside the border, padding is inside'
      },
      {
        question: 'How do you handle form submission in JavaScript?',
        options: [
          'Using submit event and e.preventDefault() to prevent default behavior',
          'By reloading the page',
          'Using onclick handler on inputs',
          'Forms cannot be handled with JavaScript'
        ],
        answer: 'Using submit event and e.preventDefault() to prevent default behavior'
      }
    ],
    hard: [
      {
        question: 'Explain the Virtual DOM and how it optimizes performance in frameworks like React.',
        options: [
          'A virtual representation of the DOM that batches updates and minimizes direct DOM manipulation',
          'A server-side rendering technique',
          'A backup of the real DOM',
          'A browser optimization feature'
        ],
        answer: 'A virtual representation of the DOM that batches updates and minimizes direct DOM manipulation'
      },
      {
        question: 'What is event bubbling and how do you stop it?',
        options: [
          'Events propagate from child to parent elements; stop with stopPropagation()',
          'Events move randomly through elements',
          'Events only affect the target element',
          'There is no way to stop it'
        ],
        answer: 'Events propagate from child to parent elements; stop with stopPropagation()'
      },
      {
        question: 'Explain how prototypal inheritance works in JavaScript.',
        options: [
          'Objects inherit from other objects via their prototype chain',
          'Classes inherit from classes like in other languages',
          'Inheritance is not possible in JavaScript',
          'All objects inherit from the window object'
        ],
        answer: 'Objects inherit from other objects via their prototype chain'
      },
      {
        question: 'What are Web Workers and when would you use them?',
        options: [
          'Background threads for heavy computations without blocking the main thread',
          'Workers that manage web servers',
          'Tools for team collaboration',
          'A browser feature for loading multiple pages'
        ],
        answer: 'Background threads for heavy computations without blocking the main thread'
      },
      {
        question: 'How do service workers improve web application performance?',
        options: [
          'They enable caching, offline functionality, and background sync',
          'They speed up the internet connection',
          'They reduce file sizes automatically',
          'They remove unused CSS'
        ],
        answer: 'They enable caching, offline functionality, and background sync'
      },
      {
        question: 'What is the difference between reflow and repaint?',
        options: [
          'Reflow recalculates layout, repaint updates only visual properties without layout changes',
          'They are the same process',
          'Reflow is for CSS, repaint is for JavaScript',
          'Neither affects performance'
        ],
        answer: 'Reflow recalculates layout, repaint updates only visual properties without layout changes'
      },
      {
        question: 'Explain the concept of tree shaking in modern bundlers.',
        options: [
          'Removing unused code and dependencies from the final bundle',
          'Reorganizing code files',
          'Compressing the code',
          'Testing code before deployment'
        ],
        answer: 'Removing unused code and dependencies from the final bundle'
      },
      {
        question: 'What is the purpose of Content Security Policy (CSP)?',
        options: [
          'To prevent XSS attacks by restricting which resources can be loaded',
          'To encrypt content on the server',
          'To compress website content',
          'To manage cookies'
        ],
        answer: 'To prevent XSS attacks by restricting which resources can be loaded'
      },
      {
        question: 'How does HTTP/2 improve performance over HTTP/1.1?',
        options: [
          'Multiplexing requests, header compression, and server push',
          'Using faster internet speeds',
          'Reducing file sizes',
          'Removing unnecessary features'
        ],
        answer: 'Multiplexing requests, header compression, and server push'
      },
      {
        question: 'What is the difference between call, apply, and bind?',
        options: [
          'call/apply invoke immediately with different argument passing; bind returns a new function',
          'They are identical',
          'Only call is used in modern JavaScript',
          'Apply and bind are outdated'
        ],
        answer: 'call/apply invoke immediately with different argument passing; bind returns a new function'
      },
      {
        question: 'Explain memoization and its benefits.',
        options: [
          'Caching function results to avoid redundant computations',
          'Remembering user preferences',
          'Storing data in memory permanently',
          'A technique for debugging'
        ],
        answer: 'Caching function results to avoid redundant computations'
      },
      {
        question: 'What is the difference between shallow and deep copying?',
        options: [
          'Shallow copies the first level only; deep copies nested objects recursively',
          'They are the same thing',
          'Shallow is for arrays, deep is for objects',
          'Deep copying is not possible in JavaScript'
        ],
        answer: 'Shallow copies the first level only; deep copies nested objects recursively'
      },
      {
        question: 'How do you implement lazy loading for images?',
        options: [
          'Using Intersection Observer API or loading="lazy" attribute',
          'By reducing image quality',
          'Using smaller image files',
          'Delaying page load time'
        ],
        answer: 'Using Intersection Observer API or loading="lazy" attribute'
      },
      {
        question: 'What is the purpose of module bundlers like Webpack?',
        options: [
          'Bundle multiple modules and assets into optimized bundles for browsers',
          'Manage database queries',
          'Create server configurations',
          'Generate HTML files'
        ],
        answer: 'Bundle multiple modules and assets into optimized bundles for browsers'
      },
      {
        question: 'Explain the concept of progressive enhancement.',
        options: [
          'Building basic functionality first, then progressively adding advanced features',
          'Slowly improving game difficulty',
          'Gradually moving files to a server',
          'Creating multiple versions of a website'
        ],
        answer: 'Building basic functionality first, then progressively adding advanced features'
      },
      {
        question: 'What are the benefits of using CSS variables?',
        options: [
          'Reusability, maintainability, and dynamic theming support',
          'Faster loading times',
          'Better browser compatibility',
          'Automatic code optimization'
        ],
        answer: 'Reusability, maintainability, and dynamic theming support'
      },
      {
        question: 'How do you handle cross-origin requests (CORS)?',
        options: [
          'Server sets appropriate CORS headers allowing specific origins',
          'Disabling security features',
          'Moving the server to the same domain',
          'Using only internal requests'
        ],
        answer: 'Server sets appropriate CORS headers allowing specific origins'
      },
      {
        question: 'What is the critical rendering path?',
        options: [
          'The sequence of steps the browser takes to render a page initially',
          'The fastest way to load a page',
          'A specific CSS property',
          'The path to the server'
        ],
        answer: 'The sequence of steps the browser takes to render a page initially'
      },
      {
        question: 'Explain the difference between preventDefault and stopPropagation.',
        options: [
          'preventDefault stops default action; stopPropagation stops event bubbling',
          'They do the same thing',
          'preventDefault is for keyboard, stopPropagation is for mouse',
          'They only work in older browsers'
        ],
        answer: 'preventDefault stops default action; stopPropagation stops event bubbling'
      },
      {
        question: 'What is the purpose of Web Sockets?',
        options: [
          'Enabling bidirectional communication between client and server over a single connection',
          'Storing files on the web',
          'Creating backup copies',
          'Managing passwords'
        ],
        answer: 'Enabling bidirectional communication between client and server over a single connection'
      }
    ]
  },
  'App Development': {
    easy: [
      {
        question: 'What does API stand for?',
        options: ['Application Programming Interface', 'Advanced Programming Interface', 'Application Process Integration', 'Automated Programming Interface'],
        answer: 'Application Programming Interface'
      },
      {
        question: 'What is React Native?',
        options: ['A framework for building cross-platform mobile apps', 'A native React library', 'A Native American library', 'A type of React component'],
        answer: 'A framework for building cross-platform mobile apps'
      },
      {
        question: 'Which company maintains Flutter?',
        options: ['Google', 'Facebook', 'Microsoft', 'Apple'],
        answer: 'Google'
      },
      {
        question: 'What is a mobile app emulator?',
        options: ['Software that simulates a mobile device on a computer', 'A phone charger', 'An app for editing photos', 'A backup service'],
        answer: 'Software that simulates a mobile device on a computer'
      },
      {
        question: 'What is the difference between iOS and Android?',
        options: ['iOS is Apple\'s OS, Android is open-source by Google', 'They are the same', 'iOS is for Android devices', 'Android is closed-source'],
        answer: 'iOS is Apple\'s OS, Android is open-source by Google'
      },
      {
        question: 'What is a widget in mobile development?',
        options: ['A UI component that displays information and functionality', 'A tool for writing code', 'A mobile app store', 'A type of animation'],
        answer: 'A UI component that displays information and functionality'
      },
      {
        question: 'What is a layout in mobile apps?',
        options: ['Arranging UI elements on the screen', 'Storing data', 'Compressing files', 'Uploading to servers'],
        answer: 'Arranging UI elements on the screen'
      },
      {
        question: 'What does HTTP/HTTPS do in mobile apps?',
        options: ['Enables communication with web servers', 'Stores local data', 'Manages permissions', 'Handles notifications'],
        answer: 'Enables communication with web servers'
      },
      {
        question: 'What is JSON used for in mobile apps?',
        options: ['Exchanging data between app and server', 'Storing files locally', 'Creating UI layouts', 'Managing permissions'],
        answer: 'Exchanging data between app and server'
      },
      {
        question: 'What is an activity in Android?',
        options: ['A single screen with a user interface', 'A background task', 'A file storage location', 'A permission level'],
        answer: 'A single screen with a user interface'
      }
    ],
    medium: [
      {
        question: 'What is the lifecycle of an Android activity?',
        options: [
          'onCreate → onStart → onResume → onPause → onStop → onDestroy',
          'Just onCreate and onDestroy',
          'Only onResume',
          'No lifecycle involved'
        ],
        answer: 'onCreate → onStart → onResume → onPause → onStop → onDestroy'
      },
      {
        question: 'How do you pass data between screens in React Native?',
        options: [
          'Using navigation params or context/state management',
          'Global variables',
          'Local storage only',
          'Restarting the app'
        ],
        answer: 'Using navigation params or context/state management'
      },
      {
        question: 'What is SharedPreferences in Android?',
        options: [
          'A storage mechanism for simple key-value pairs',
          'A way to share code between developers',
          'A permission system',
          'A networking library'
        ],
        answer: 'A storage mechanism for simple key-value pairs'
      },
      {
        question: 'What are native modules in React Native?',
        options: [
          'JavaScript modules that access platform-specific features',
          'Built-in React components',
          'Server-side libraries',
          'Animation frameworks'
        ],
        answer: 'JavaScript modules that access platform-specific features'
      },
      {
        question: 'How do you handle app permissions in Android?',
        options: [
          'Requesting permissions using PermissionContext or runtime permission checks',
          'No permissions needed',
          'Only in AndroidManifest.xml',
          'Permissions are automatic'
        ],
        answer: 'Requesting permissions using PermissionContext or runtime permission checks'
      }
    ],
    hard: [
      {
        question: 'What is the difference between Foreground and Background Services?',
        options: [
          'Foreground shows notification, background runs silently with restrictions',
          'They are identical',
          'Background is faster',
          'Only one can run at a time'
        ],
        answer: 'Foreground shows notification, background runs silently with restrictions'
      },
      {
        question: 'How do you optimize bundle size in React Native?',
        options: [
          'Code splitting, lazy loading, tree shaking, and using proactive libraries',
          'Removing all features',
          'Using more dependencies',
          'Disabling optimizations'
        ],
        answer: 'Code splitting, lazy loading, tree shaking, and using proactive libraries'
      },
      {
        question: 'What are background jobs in mobile apps?',
        options: [
          'Tasks that run without user interaction, like syncing data',
          'Jobs running on a server',
          'Database operations only',
          'System notifications'
        ],
        answer: 'Tasks that run without user interaction, like syncing data'
      }
    ]
  },
  'AI': {
    easy: [
      {
        question: 'What does AI stand for?',
        options: ['Artificial Intelligence', 'Advanced Internet', 'Application Integration', 'Automated Information'],
        answer: 'Artificial Intelligence'
      },
      {
        question: 'What is machine learning?',
        options: ['Technology enabling systems to learn from data without explicit programming', 'Teaching humans to use machines', 'A type of robot', 'Internet protocol'],
        answer: 'Technology enabling systems to learn from data without explicit programming'
      },
      {
        question: 'What is a neural network?',
        options: ['A computational model inspired by biological neural networks', 'A computer network', 'An internet connection', 'A social media platform'],
        answer: 'A computational model inspired by biological neural networks'
      },
      {
        question: 'What is supervised learning?',
        options: ['Learning from labeled training data with known input-output pairs', 'Learning from a supervisor', 'Learning without data', 'A type of school'],
        answer: 'Learning from labeled training data with known input-output pairs'
      },
      {
        question: 'What is unsupervised learning?',
        options: ['Learning from unlabeled data to find patterns', 'Learning without a teacher', 'Learning on a computer', 'A type of meditation'],
        answer: 'Learning from unlabeled data to find patterns'
      }
    ],
    medium: [
      {
        question: 'What is a training dataset used for?',
        options: [
          'Teaching a model to recognize patterns and make predictions',
          'Testing the final model',
          'Storing only results',
          'Creating documentation'
        ],
        answer: 'Teaching a model to recognize patterns and make predictions'
      },
      {
        question: 'What is overfitting in machine learning?',
        options: [
          'Model memorizes training data too well, performing poorly on new data',
          'Using too many computers',
          'Having too much data',
          'Training for too long is impossible'
        ],
        answer: 'Model memorizes training data too well, performing poorly on new data'
      },
      {
        question: 'What is the purpose of validation dataset?',
        options: [
          'To tune hyperparameters and evaluate model performance during training',
          'To test the final model',
          'To validate user input',
          'To backup training data'
        ],
        answer: 'To tune hyperparameters and evaluate model performance during training'
      }
    ],
    hard: [
      {
        question: 'What is the purpose of the test dataset?',
        options: [
          'To evaluate model performance on unseen data to assess generalization ability',
          'To train the model',
          'To store results',
          'To backup the model'
        ],
        answer: 'To evaluate model performance on unseen data to assess generalization ability'
      },
      {
        question: 'What is cross-validation?',
        options: [
          'Technique of splitting data into multiple folds for more robust evaluation',
          'Validating across different servers',
          'Comparing multiple models',
          'A type of security protocol'
        ],
        answer: 'Technique of splitting data into multiple folds for more robust evaluation'
      },
      {
        question: 'What is the bias-variance tradeoff?',
        options: [
          'Balance between underfitting (high bias) and overfitting (high variance)',
          'A personal preference',
          'A software bug',
          'A hardware limitation'
        ],
        answer: 'Balance between underfitting (high bias) and overfitting (high variance)'
      }
    ]
  },
  'Deep Learning': {
    easy: [
      {
        question: 'What is a perceptron?',
        options: ['Basic unit of neural network that takes inputs and produces output', 'A type of camera', 'A neural tool', 'A programming paradigm'],
        answer: 'Basic unit of neural network that takes inputs and produces output'
      },
      {
        question: 'What is a layer in a neural network?',
        options: ['Collection of neurons processing information', 'A sheet of material', 'A software version', 'A database table'],
        answer: 'Collection of neurons processing information'
      },
      {
        question: 'What is activation function?',
        options: ['Function that introduces non-linearity to neural networks', 'A type of enzyme', 'A spring mechanism', 'An activation code'],
        answer: 'Function that introduces non-linearity to neural networks'
      },
      {
        question: 'What is backpropagation?',
        options: ['Algorithm for training neural networks by propagating errors backward', 'Moving backward in space', 'A type of programming', 'A database operation'],
        answer: 'Algorithm for training neural networks by propagating errors backward'
      },
      {
        question: 'What does a CNN stand for?',
        options: ['Convolutional Neural Network', 'Computer Network Node', 'Central Neural Network', 'Connected Network Nodes'],
        answer: 'Convolutional Neural Network'
      }
    ],
    medium: [
      {
        question: 'What is the purpose of convolutional layers?',
        options: [
          'Extract features from input data through learned filters',
          'Compress data',
          'Store information',
          'Display images'
        ],
        answer: 'Extract features from input data through learned filters'
      },
      {
        question: 'What does RNN stand for?',
        options: [
          'Recurrent Neural Network',
          'Recursive Neural Network',
          'Regional Neural Network',
          'Relational Neural Network'
        ],
        answer: 'Recurrent Neural Network'
      },
      {
        question: 'What is a loss function?',
        options: [
          'Measures how far model predictions are from actual values',
          'A function for losing data',
          'A type of password',
          'A database query'
        ],
        answer: 'Measures how far model predictions are from actual values'
      }
    ],
    hard: [
      {
        question: 'What is a transformer architecture?',
        options: [
          'Neural network architecture based on attention mechanisms, used in NLP',
          'A toy that changes shape',
          'A type of electrical device',
          'A programming pattern'
        ],
        answer: 'Neural network architecture based on attention mechanisms, used in NLP'
      },
      {
        question: 'What is transfer learning?',
        options: [
          'Using pre-trained model as starting point for new task',
          'Moving data between servers',
          'Transferring code between languages',
          'A type of education'
        ],
        answer: 'Using pre-trained model as starting point for new task'
      }
    ]
  },
  'DSA': {
    easy: [
      {
        question: 'What is an array?',
        options: ['Collection of items stored in adjacent memory locations', 'A tool for mathematics', 'A type of display', 'A furniture item'],
        answer: 'Collection of items stored in adjacent memory locations'
      },
      {
        question: 'What is a stack?',
        options: ['Last-in-first-out (LIFO) data structure', 'A pile of papers', 'A type of closet', 'A computer component'],
        answer: 'Last-in-first-out (LIFO) data structure'
      },
      {
        question: 'What is a queue?',
        options: ['First-in-first-out (FIFO) data structure', 'A line of people waiting', 'A type of music', 'A software queue'],
        answer: 'First-in-first-out (FIFO) data structure'
      },
      {
        question: 'What is a linked list?',
        options: ['Linear data structure with nodes connected via pointers', 'A list of links', 'A type of chain', 'An HTML element'],
        answer: 'Linear data structure with nodes connected via pointers'
      },
      {
        question: 'What is linear search?',
        options: ['Searching elements sequentially until found or end reached', 'A mathematical function', 'A searching engine', 'A physics concept'],
        answer: 'Searching elements sequentially until found or end reached'
      }
    ],
    medium: [
      {
        question: 'What is time complexity?',
        options: [
          'Measure of how algorithm runtime grows with input size',
          'Time taken to fix bugs',
          'Duration of programming',
          'Speed of computer'
        ],
        answer: 'Measure of how algorithm runtime grows with input size'
      },
      {
        question: 'What is binary search?',
        options: [
          'Efficient search on sorted data by dividing search space in half',
          'Searching for 1s and 0s',
          'A type of tree search',
          'Searching two arrays'
        ],
        answer: 'Efficient search on sorted data by dividing search space in half'
      },
      {
        question: 'What is a hash table?',
        options: [
          'Data structure using hash function to map keys to values',
          'A table for hashing passwords',
          'A food preparation surface',
          'A storage cabinet'
        ],
        answer: 'Data structure using hash function to map keys to values'
      }
    ],
    hard: [
      {
        question: 'What is Big O notation?',
        options: [
          'Mathematical notation describing worst-case algorithm performance',
          'A university',
          'A musical note',
          'A type of variable'
        ],
        answer: 'Mathematical notation describing worst-case algorithm performance'
      },
      {
        question: 'What is dynamic programming?',
        options: [
          'Technique solving complex problems by breaking into simpler subproblems',
          'Programming that changes during execution',
          'A type of testing',
          'Runtime modification of code'
        ],
        answer: 'Technique solving complex problems by breaking into simpler subproblems'
      }
    ]
  },
  'Git & GitHub': {
    easy: [
      {
        question: 'What is Git?',
        options: ['Version control system for tracking code changes', 'A website builder', 'A search engine', 'A social media platform'],
        answer: 'Version control system for tracking code changes'
      },
      {
        question: 'What is a repository?',
        options: ['Storage location for project files and version history', 'A library', 'A warehouse building', 'A database'],
        answer: 'Storage location for project files and version history'
      },
      {
        question: 'What does "commit" mean in Git?',
        options: ['Saving changes to repository with a message', 'Dedicating time to learning', 'Moving files', 'Deleting content'],
        answer: 'Saving changes to repository with a message'
      },
      {
        question: 'What is a branch in Git?',
        options: ['Independent line of development for parallel work', 'A part of a tree', 'A type of river', 'A company division'],
        answer: 'Independent line of development for parallel work'
      },
      {
        question: 'What is GitHub?',
        options: ['Web platform for hosting Git repositories', 'A GitHub only', 'A server', 'A programming language'],
        answer: 'Web platform for hosting Git repositories'
      }
    ],
    medium: [
      {
        question: 'What is a merge conflict?',
        options: [
          'Occurs when Git cannot automatically merge branches due to conflicting changes',
          'Two people working on same file',
          'Deleting a branch',
          'Creating a new branch'
        ],
        answer: 'Occurs when Git cannot automatically merge branches due to conflicting changes'
      },
      {
        question: 'What is a pull request?',
        options: [
          'Request to merge code changes from one branch to another',
          'Downloading a file',
          'Extracting data',
          'A request to join a team'
        ],
        answer: 'Request to merge code changes from one branch to another'
      },
      {
        question: 'What is staging in Git?',
        options: [
          'Preparing specific changes to be included in next commit',
          'A theater location',
          'A performance area',
          'A pipeline step'
        ],
        answer: 'Preparing specific changes to be included in next commit'
      }
    ],
    hard: [
      {
        question: 'What is rebasing in Git?',
        options: [
          'Re-applying commits on top of another branch to create linear history',
          'Going back to base camp',
          'Restarting a project',
          'Returning to main branch only'
        ],
        answer: 'Re-applying commits on top of another branch to create linear history'
      },
      {
        question: 'What is cherry-pick in Git?',
        options: [
          'Selecting and applying specific commits from one branch to another',
          'Choosing the best code randomly',
          'Deleting commits',
          'A merge strategy'
        ],
        answer: 'Selecting and applying specific commits from one branch to another'
      }
    ]
  },
  'Problem Solving': {
    easy: [
      {
        question: 'What is the first step in problem-solving?',
        options: ['Understanding the problem clearly', 'Jumping to coding', 'Asking for help', 'Restarting the computer'],
        answer: 'Understanding the problem clearly'
      },
      {
        question: 'What is an algorithm?',
        options: ['Step-by-step procedure to solve a problem', 'A musical instrument', 'A mathematical formula', 'A type of virus'],
        answer: 'Step-by-step procedure to solve a problem'
      },
      {
        question: 'What is pseudocode?',
        options: ['Human-readable description of algorithm without actual code syntax', 'Fake code', 'Code that does not run', 'A type of joke'],
        answer: 'Human-readable description of algorithm without actual code syntax'
      },
      {
        question: 'What is debugging?',
        options: ['Finding and fixing errors in code', 'Removing insects', 'Cleaning a room', 'Updating software'],
        answer: 'Finding and fixing errors in code'
      },
      {
        question: 'What is a breakpoint?',
        options: ['Point where debugger stops to inspect program state', 'A moment when someone breaks', 'A gap in code', 'A line break'],
        answer: 'Point where debugger stops to inspect program state'
      }
    ],
    medium: [
      {
        question: 'What is divide and conquer?',
        options: [
          'Strategy of breaking problem into subproblems, solving each, then combining',
          'A military strategy',
          'A business tactic',
          'A sports technique'
        ],
        answer: 'Strategy of breaking problem into subproblems, solving each, then combining'
      },
      {
        question: 'What is the purpose of testing?',
        options: [
          'Verify code works correctly and finds bugs before production',
          'Passing an exam',
          'Checking homework',
          'Measuring intelligence'
        ],
        answer: 'Verify code works correctly and finds bugs before production'
      },
      {
        question: 'What is a test case?',
        options: [
          'Specific input and expected output to verify correctness',
          'A case for storing tests',
          'A legal case about testing',
          'A container'
        ],
        answer: 'Specific input and expected output to verify correctness'
      }
    ],
    hard: [
      {
        question: 'What is the purpose of code review?',
        options: [
          'Improve code quality, catch bugs, and share knowledge among team',
          'Reading code for entertainment',
          'Grading programmer performance',
          'Documenting code'
        ],
        answer: 'Improve code quality, catch bugs, and share knowledge among team'
      },
      {
        question: 'What is technical debt?',
        options: [
          'Cost of quick fixes instead of proper solutions',
          'Money owed for software',
          'Debt related to technology',
          'A type of credit'
        ],
        answer: 'Cost of quick fixes instead of proper solutions'
      }
    ]
  },
  'Software Development': {
    easy: [
      {
        question: 'What does SDLC stand for?',
        options: ['Software Development Life Cycle', 'System Design Life Control', 'Software Delivery Life Cycle', 'System Development Level Check'],
        answer: 'Software Development Life Cycle'
      },
      {
        question: 'What are the phases of SDLC?',
        options: [
          'Planning, Analysis, Design, Development, Testing, Deployment, Maintenance',
          'Only coding',
          'Testing and deployment',
          'Planning and testing'
        ],
        answer: 'Planning, Analysis, Design, Development, Testing, Deployment, Maintenance'
      },
      {
        question: 'What is agile methodology?',
        options: ['Iterative approach with regular feedback and continuous improvement', 'Moving quickly', 'Being flexible', 'A type of dance'],
        answer: 'Iterative approach with regular feedback and continuous improvement'
      },
      {
        question: 'What is a sprint in agile?',
        options: ['Fixed time period for completing specific tasks', 'Running fast', 'A race', 'A quick task'],
        answer: 'Fixed time period for completing specific tasks'
      },
      {
        question: 'What is Waterfall methodology?',
        options: ['Sequential approach where each phase completes before next begins', 'Water flowing down', 'A type of graph', 'A cascade feature'],
        answer: 'Sequential approach where each phase completes before next begins'
      }
    ],
    medium: [
      {
        question: 'What is the purpose of unit testing?',
        options: [
          'Test individual components in isolation to ensure correctness',
          'Testing entire application',
          'Testing user interface',
          'Testing random code'
        ],
        answer: 'Test individual components in isolation to ensure correctness'
      },
      {
        question: 'What is integration testing?',
        options: [
          'Testing how different components work together',
          'Testing one component',
          'Testing the database',
          'Testing files'
        ],
        answer: 'Testing how different components work together'
      },
      {
        question: 'What is a API contract?',
        options: [
          'Agreement on API specifications between client and server',
          'A legal agreement',
          'A contract for hiring',
          'An API license'
        ],
        answer: 'Agreement on API specifications between client and server'
      }
    ],
    hard: [
      {
        question: 'What is continuous integration (CI)?',
        options: [
          'Practice of merging code changes and running automated tests frequently',
          'Continuous learning',
          'Staying focused',
          'Repeated meetings'
        ],
        answer: 'Practice of merging code changes and running automated tests frequently'
      },
      {
        question: 'What is continuous deployment (CD)?',
        options: [
          'Automatically releasing code changes to production after passing tests',
          'Deploying manually',
          'Scheduled updates',
          'Complex deployment'
        ],
        answer: 'Automatically releasing code changes to production after passing tests'
      }
    ]
  },
  'Soft Skills': {
    easy: [
      {
        question: 'What is communication?',
        options: ['Exchange of information between people', 'A device that sends signals', 'A type of computer', 'A messaging app'],
        answer: 'Exchange of information between people'
      },
      {
        question: 'What is teamwork?',
        options: ['Collaborative effort of a group to achieve common goals', 'A sports event', 'A workout', 'A type of music'],
        answer: 'Collaborative effort of a group to achieve common goals'
      },
      {
        question: 'What is time management?',
        options: ['Organizing and planning how to spend time effectively', 'Watching clocks', 'Keeping time', 'A time app'],
        answer: 'Organizing and planning how to spend time effectively'
      },
      {
        question: 'What is leadership?',
        options: ['Guiding and influencing others toward goals', 'Being first in line', 'Having authority', 'Being popular'],
        answer: 'Guiding and influencing others toward goals'
      },
      {
        question: 'What is adaptability?',
        options: ['Ability to adjust to new situations and changes', 'Adapting devices', 'Changing homes', 'Switching jobs'],
        answer: 'Ability to adjust to new situations and changes'
      }
    ],
    medium: [
      {
        question: 'What is emotional intelligence?',
        options: [
          'Ability to understand and manage emotions in oneself and others',
          'Being smart and emotional',
          'Understanding computers',
          'a type of intelligence test'
        ],
        answer: 'Ability to understand and manage emotions in oneself and others'
      },
      {
        question: 'What is active listening?',
        options: [
          'Fully concentrating on what others say without interrupting',
          'Listening to music actively',
          'Hearing sounds',
          'Using headphones'
        ],
        answer: 'Fully concentrating on what others say without interrupting'
      },
      {
        question: 'What is conflict resolution?',
        options: [
          'Process of resolving disagreements peacefully and fairly',
          'Creating conflicts',
          'Avoiding disagreements',
          'Fighting battles'
        ],
        answer: 'Process of resolving disagreements peacefully and fairly'
      }
    ],
    hard: [
      {
        question: 'What is strategic thinking?',
        options: [
          'Ability to plan and think long-term for achieving goals',
          'Thinking about strategy games',
          'Planning a trip',
          'Making quick decisions'
        ],
        answer: 'Ability to plan and think long-term for achieving goals'
      },
      {
        question: 'What is change management?',
        options: [
          'Process of preparing and supporting people through organizational changes',
          'Managing personal change',
          'Exchanging money',
          'Altering files'
        ],
        answer: 'Process of preparing and supporting people through organizational changes'
      }
    ]
  },
  'Programming Basics': {
    easy: [
      {
        question: 'What is a variable?',
        options: ['Container for storing data values', 'Something that changes', 'A math term', 'A type of function'],
        answer: 'Container for storing data values'
      },
      {
        question: 'What is a data type?',
        options: ['Classification of data (integer, string, boolean, etc.)', 'A mail type', 'A type of data', 'A type of database'],
        answer: 'Classification of data (integer, string, boolean, etc.)'
      },
      {
        question: 'What is a function?',
        options: ['Reusable block of code that performs specific task', 'A math operation', 'A role or purpose', 'A button'],
        answer: 'Reusable block of code that performs specific task'
      },
      {
        question: 'What is a loop?',
        options: ['Structure that repeats code block while condition is true', 'A circular shape', 'A type of rope', 'A roller coaster'],
        answer: 'Structure that repeats code block while condition is true'
      },
      {
        question: 'What is a conditional?',
        options: ['Statement that executes code based on condition', 'A shampoo product', 'A requirement', 'A type of verb'],
        answer: 'Statement that executes code based on condition'
      }
    ],
    medium: [
      {
        question: 'What is the difference between a parameter and argument?',
        options: [
          'Parameter is in function definition, argument is value passed to function',
          'They are the same',
          'Argument comes first',
          'Parameter is for functions only'
        ],
        answer: 'Parameter is in function definition, argument is value passed to function'
      },
      {
        question: 'What is scope in programming?',
        options: [
          'Region of code where a variable is accessible',
          'Looking far away',
          'A type of telescope',
          'A size measurement'
        ],
        answer: 'Region of code where a variable is accessible'
      },
      {
        question: 'What is recursion?',
        options: [
          'Function calling itself to solve a problem',
          'Going back in time',
          'Repeating a pattern',
          'A recursive error'
        ],
        answer: 'Function calling itself to solve a problem'
      }
    ],
    hard: [
      {
        question: 'What is object-oriented programming (OOP)?',
        options: [
          'Programming paradigm using objects and classes',
          'Programming about orientations',
          'Programming with objects only',
          'A type of function'
        ],
        answer: 'Programming paradigm using objects and classes'
      },
      {
        question: 'What is polymorphism?',
        options: [
          'Ability of functions/objects to take multiple forms',
          'Many particles',
          'Many shapes',
          'Multiple inheritance'
        ],
        answer: 'Ability of functions/objects to take multiple forms'
      }
    ]
  }
}

/**
 * Generate quiz questions for a specific course and difficulty
 * @param {string} courseTitle - Title of the course
 * @param {string} difficulty - Difficulty level (easy, medium, hard)
 * @returns {Array} Array of 20 questions
 */
export function generateQuiz(courseTitle, difficulty = 'easy') {
  const courseData = quizDatabase[courseTitle] || quizDatabase['Programming Basics']
  const difficultyQuestions = courseData[difficulty] || courseData['easy']

  // Shuffle and return exactly 20 questions
  const shuffled = [...difficultyQuestions].sort(() => Math.random() - 0.5)
  return shuffled.slice(0, 20)
}

/**
 * Get all available courses for quiz
 */
export function getAvailableCourses() {
  return Object.keys(quizDatabase)
}

/**
 * Get difficulty levels
 */
export function getDifficultyLevels() {
  return ['easy', 'medium', 'hard']
}
