# 🧪 Quiz System Testing Guide

## Pre-Testing Checklist

- [ ] Backend running on port 5000
- [ ] Frontend running on port 5173
- [ ] MongoDB connected and running
- [ ] At least one course exists in database
- [ ] No console errors in browser DevTools
- [ ] No console errors in terminal

---

## 🔧 Setup for Testing

### 1. Start Backend
```bash
cd server
npm install  # if needed
npm run dev
# Expected output:
# ✅ MongoDB connected successfully
# 🚀 SkillPath AI Backend Server Running on port 5000
```

### 2. Start Frontend
```bash
cd ../client
npm install  # if needed
npm run dev
# Expected output:
# VITE v4.5.0 ready in 123 ms
# ➜  Local: http://localhost:5173
```

### 3. Create Sample Course (if needed)
```javascript
// MongoDB Console / Compass
db.courses.insertOne({
  title: "Web Development",
  description: "Learn web development from scratch",
  instructor: "John Doe",
  level: "Beginner",
  duration: 40,
  roadmap: ["HTML", "CSS", "JavaScript"],
  platforms: [{ name: "Udemy", url: "https://udemy.com" }],
  videos: ["https://www.youtube.com/embed/3JluqTojuME"],
  topics: ["Frontend", "Backend"],
  rating: 4.5
})
```

---

## 📝 Test Cases

### Test 1: Load Quiz Difficulty Selection
**Objective**: Verify quiz page loads with difficulty selector

**Steps**:
1. Go to http://localhost:5173/courses
2. Click "Quiz" button on any course card
3. Observe difficulty selection screen

**Expected Result**:
- ✅ Page loads without errors
- ✅ Three difficulty buttons visible (Easy, Medium, Hard)
- ✅ "Start Quiz" button is disabled until difficulty selected
- ✅ Browser console shows no errors

**Debug If Failed**:
```javascript
// Check console for:
console.log('Quiz Route Error')
// If courseId is undefined, URL might be wrong
```

---

### Test 2: Load Questions (Easy)
**Objective**: Verify 20 questions load correctly

**Steps**:
1. From Test 1, click "Easy" difficulty
2. Click "Start Quiz" button
3. Wait for questions to load

**Expected Result**:
- ✅ 20 questions load within 2 seconds
- ✅ Quiz page shows "Question 1 of 20"
- ✅ First question and 4 options visible
- ✅ Console shows: "Fetching quiz for course..."
- ✅ No errors in console

**Debug If Failed**:
```javascript
// Check console log:
// "Quiz response: {...}"
// Verify it has 20 questions

// Check network tab:
// GET /api/quiz/[courseId]/easy should return 200
```

---

### Test 3: Answer Selection
**Objective**: Verify answer selection works

**Steps**:
1. From Test 2, click any option
2. Observe button styling change
3. Click another question from navigator
4. Come back to first question

**Expected Result**:
- ✅ Selected option highlights in indigo
- ✅ Radio circle shows checkmark
- ✅ Answer persists when navigating away
- ✅ Question navigator shows green highlight for answered questions

**Debug If Failed**:
```javascript
// Check state:
console.log(answers)  // Should show {0: "Answer text", ...}
```

---

### Test 4: Navigation Between Questions
**Objective**: Verify question navigation works

**Steps**:
1. From Test 2, answer current question
2. Click "Next →" button
3. Verify new question loads
4. Click "← Previous" button
5. Verify previous question displays
6. Click number in navigator at bottom

**Expected Result**:
- ✅ Next/Previous buttons work
- ✅ Current question index updates ("Question X of 20")
- ✅ Progress bar moves accordingly
- ✅ Navigator allows direct jump to questions
- ✅ Answered questions show in green

**Debug If Failed**:
```javascript
// Check navigation functions
console.log('Current Index:', currentQuestionIndex)
console.log('Total Questions:', quiz.totalQuestions)
```

---

### Test 5: Complete Quiz Submission
**Objective**: Verify all questions answered and submission works

**Steps**:
1. From Test 2, answer all 20 questions
2. Navigate to last question (Question 20 of 20)
3. Click "Submit Quiz" button
4. Wait for results to load

**Expected Result**:
- ✅ Submit button appears on last question
- ✅ Submit button disabled if any question unanswered
- ✅ Results page loads within 3 seconds
- ✅ Shows percentage score and pass/fail status
- ✅ Browser console shows: "Submitting quiz: {...}"

**Debug If Failed**:
```bash
# Check backend logs for errors
# Check network tab: POST /api/quiz/submit

# Expected response:
{
  success: true,
  data: {
    correctAnswers: [0-20],
    score: [0-100],
    percentage: [0-100],
    passed: boolean
  }
}
```

---

### Test 6: View Detailed Results
**Objective**: Verify detailed question-by-question feedback

**Steps**:
1. From Test 5 (on results page)
2. Scroll through "Detailed Results" section
3. Verify all 20 questions shown
4. Check formatting of correct/incorrect indicators

**Expected Result**:
- ✅ All 20 questions displayed
- ✅ Correct answers show ✅ (green background)
- ✅ Wrong answers show ❌ (red background)
- ✅ Your answer shown clearly
- ✅ Correct answer shown for wrong answers
- ✅ Questions are formatted clearly with full text

**Debug If Failed**:
```javascript
// Check results object:
console.log('Results:', results)
console.log('Detailed Results:', results.detailedResults)
console.log('Questions Count:', results.detailedResults.length)
```

---

### Test 7: Difficulty Level Variations
**Objective**: Verify each difficulty has different questions

**Steps**:
1. Complete Test 5 with "Easy" difficulty
2. Click "Retake Quiz"
3. Select "Medium" difficulty
4. Answer a few questions and note them
5. Repeat with "Hard" difficulty

**Expected Result**:
- ✅ Easy questions are simpler (basic concepts)
- ✅ Medium questions are more complex (practical)
- ✅ Hard questions are most challenging (advanced)
- ✅ Different questions for each difficulty level
- ✅ Each has exactly 20 questions

**Debug If Failed**:
```javascript
// Check question quality
// Easy: Should have basic definition questions
// Medium: Should have scenario-based questions
// Hard: Should have edge cases and advanced topics
```

---

### Test 8: Score Interpretation
**Objective**: Verify score messaging is correct

**Steps**:
1. Take Easy quiz and intentionally answer incorrectly (get ~10 correct = 50%)
2. Note the message
3. Take again and answer correctly (get ~15-16 correct = 75-80%)
4. Note the message
5. Take again and answer nearly all correct (get ~19-20 = 95-100%)

**Expected Messages**:
- ✅ 0-10: "Beginner - Keep practicing!"
- ✅ 11-15: "Intermediate - Good progress!"
- ✅ 16-20: "Advanced - Excellent work!"

**Debug If Failed**:
```javascript
// Check getDifficultyMessage function in Quiz.jsx
```

---

### Test 9: Multiple Courses
**Objective**: Verify quiz works for different courses

**Steps**:
1. Complete Test 5 for "Web Development"
2. Go back to Courses
3. Take quiz for "App Development" or another course
4. Verify questions are relevant to that course

**Expected Result**:
- ✅ Web Development questions about HTML/CSS/JS
- ✅ App Development questions about React Native/lifecycle
- ✅ AI questions about machine learning
- ✅ Each course has course-specific questions

**Debug If Failed**:
```javascript
// Verify course title in URL matches course in database
// Check generateQuiz function for course name
```

---

### Test 10: Session Management
**Objective**: Verify data persists in current session

**Steps**:
1. Start a quiz (don't submit)
2. Answer 5 questions
3. Refresh the page (F5)
4. Navigate back to quiz

**Expected Result**:
- ✅ Quiz state resets (you're back at difficulty selection)
- ✅ No data lost (this is expected behavior)

**Note**: Answers are session-only. To persist across sessions, results must be submitted.

---

### Test 11: Error Handling
**Objective**: Verify error messages display correctly

**Steps**:
1. Stop backend server
2. Try to take a quiz
3. Observe error message
4. Restart backend
5. Take quiz again (should work)

**Expected Result**:
- ✅ Error message appears: "Failed to load quiz"
- ✅ Error is user-friendly and actionable
- ✅ Works again once backend is back up
- ✅ No console errors (only network error expected)

**Debug If Failed**:
```javascript
// Check error handling in Quiz.jsx
// Check try/catch blocks in handleStartQuiz
```

---

### Test 12: Mobile Responsiveness
**Objective**: Verify UI works on mobile devices

**Steps**:
1. Open quiz page
2. Press F12 (DevTools)
3. Click device toolbar (mobile view)
4. Test on different screen sizes (iPhone, iPad)
5. Navigate through questions
6. Submit quiz

**Expected Result**:
- ✅ Layout adjusts to mobile screen
- ✅ Buttons are large enough to tap
- ✅ Text is readable without zooming
- ✅ Questions and options stack properly
- ✅ Results are readable on mobile
- ✅ No horizontal scrolling needed

**Debug If Failed**:
```css
/* Check Tailwind responsive classes in Quiz.jsx */
/* Should use md:, lg: breakpoints */
```

---

## 📊 Performance Testing

### Load Time
```
Should complete < 2 seconds:
1. Quiz load (20 questions fetch): < 1 second
2. Questions render: < 0.5 seconds
3. Answer selection & navigation: < 0.1 seconds each
4. Quiz submission: < 1 second
5. Results display: < 0.5 seconds
```

### Memory Usage
```
Should stay < 100MB:
- Quiz component with 20 questions
- Previous attempts in session storage
- Progress tracking data
```

### Network
```
API Calls:
- GET /api/quiz/:courseId/:difficulty: ~10-15 KB
- POST /api/quiz/submit: ~20-30 KB response
- Overall: < 50 KB per attempt
```

---

## 🔍 Database Verification

### Check Quiz Results Saved
```javascript
// MongoDB:
db.progress.findOne({ courseId: "..." })

// Should return:
{
  userId: "...",
  courseId: "...",
  difficulty: "easy",
  score: 90,
  percentage: 90,
  passed: true,
  createdAt: ISODate(...),
  updatedAt: ISODate(...)
}
```

### Verify Questions Generated
```javascript
// In Backend Console:
import { generateQuiz } from './server/utils/generateQuiz.js'
const questions = generateQuiz('Web Development', 'easy')
console.log('Questions:', questions.length)  // Should be 20
console.log('First Question:', questions[0])
```

---

## ✅ Final Verification Checklist

- [ ] Quiz loads without errors
- [ ] All 20 questions display correctly
- [ ] Answer selection works
- [ ] Navigation between questions works  
- [ ] Can navigate to last question
- [ ] Submit button appears on last question
- [ ] Submit works and shows results
- [ ] Results display all 20 questions
- [ ] Correct/incorrect indicators work
- [ ] Score calculation is correct
- [ ] Messages match difficulty levels
- [ ] Retake quiz works
- [ ] Different difficulties have different questions
- [ ] Works on mobile
- [ ] No console errors
- [ ] Progress saved to database

---

## 🚀 Production Readiness

Once all tests pass:

- [ ] Verify with 10+ different courses
- [ ] Test with 100+ concurrent users (load test)
- [ ] Verify database indexes are optimized
- [ ] Check API response times under load
- [ ] Set up monitoring and logging
- [ ] Document known limitations
- [ ] Create user documentation
- [ ] Deploy to production

---

## 📞 Troubleshooting

### Issue: Course not found error
```bash
# Solution:
1. Verify course exists: db.courses.findOne({title: "Web Development"})
2. Check exact title matches quiz system
3. Create course if missing
```

### Issue: Wrong answer count
```bash
# Solution:
1. Verify all answers submitted
2. Check answer text matches exactly
3. Review backend generateQuiz for typos
```

### Issue: Questions won't load
```bash
# Solution:
1. Check network tab for 500 error
2. Look at backend console for errors
3. Verify MongoDB connection
4. Check courseId is valid
```

### Issue: Results not showing
```bash
# Solution:
1. Ensure all 20 questions answered
2. Check network tab POST request
3. Verify response format
4. Check browser console
```

---

## 🎉 Testing Complete!

When all tests pass, your quiz system is ready for production. Celebrate! 🎊

---

**Last Updated**: April 2026  
**Quiz System Version**: 1.0 (Production)  
**Test Coverage**: 12 comprehensive test cases
