import mongoose from 'mongoose';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import Course from '../models/Course.js';
import Quiz from '../models/Quiz.js';
import { generateQuiz } from '../utils/generateQuiz.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load env vars
dotenv.config({ path: path.join(__dirname, '../.env') });

const seedQuizzes = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB Connected...');

    // Clear existing quizzes
    await Quiz.deleteMany({});
    console.log('Cleared existing quizzes from database.');

    // Fetch all courses
    const courses = await Course.find({});
    if (courses.length === 0) {
      console.log('No courses found in database. Please seed courses first.');
      process.exit(1);
    }

    const difficulties = ['easy', 'medium', 'hard'];
    let createdCount = 0;

    for (const course of courses) {
      for (const difficulty of difficulties) {
        // Generate questions using the existing utility
        const questions = generateQuiz(course.title, difficulty);

        // Map the generated questions to match the new schema exactly
        const mappedQuestions = questions.map((q) => ({
          question: q.question,
          options: q.options,
          correctAnswer: q.answer, // maps 'answer' to 'correctAnswer'
        }));

        if (mappedQuestions.length > 0) {
          const quiz = new Quiz({
            courseId: course._id,
            title: `${course.title} - ${difficulty.charAt(0).toUpperCase() + difficulty.slice(1)} Quiz`,
            description: `Test your knowledge of ${course.title} with this ${difficulty} level quiz.`,
            difficulty: difficulty,
            questions: mappedQuestions,
            passingScore: 60,
          });

          await quiz.save();
          createdCount++;
        }
      }
    }

    console.log(`Successfully seeded ${createdCount} quizzes across ${courses.length} courses!`);
    process.exit();
  } catch (error) {
    console.error('Error seeding quizzes:', error);
    process.exit(1);
  }
};

seedQuizzes();
