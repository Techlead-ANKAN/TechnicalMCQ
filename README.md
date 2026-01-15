# Technical MCQ Quiz Application

A fully responsive React quiz application for technical MCQ practice with two modes: Learning Mode and Exam Mode.

## Features

### 🎓 Learning Mode
- **One question at a time** with instant feedback
- **Progress tracking** with visual progress bar
- **Correct answer highlighting** after submission
- **No time pressure** - learn at your own pace
- **Subject tags** displayed for each question
- Navigate between questions using Previous/Next buttons

### 🏆 Exam Mode
- **Vigorous question randomization** using Fisher-Yates shuffle
- **Configurable exam settings:**
  - Select 15, 30, or 45 questions
  - Auto timer (0.5 min per question, rounded down)
  - Custom timer option
- **Countdown timer** with visual warning when < 5 minutes
- **Question navigator sidebar** (desktop) / bottom sheet (mobile)
- **Visual question status** - answered questions highlighted in green
- **Auto-submit** when timer runs out
- **Comprehensive score card** showing:
  - Total score and percentage
  - Correct/Incorrect/Skipped breakdown
  - Detailed answer review with color coding

### 🎨 Design Features
- **Responsive design** - works perfectly on laptop and PC screens
- **Dark mode ready** - full dark mode support throughout
- **Inter font** from Google Fonts for clean typography
- **Design system** following Design_UI_temp.md guidelines:
  - Primary color: #2563eb (blue)
  - Smooth transitions and hover effects
  - Card-based layout with shadow-card
  - Consistent spacing and border radius
  - Professional color-coded feedback

## Tech Stack

- **React 18.3.1** - UI library
- **Vite 6.0.11** - Build tool
- **React Router DOM 7.2.0** - Routing
- **TailwindCSS 3.4.17** - Styling
- **Lucide React** - Icons
- **clsx** - Conditional class management

## Project Structure

```
quiz-app/
├── src/
│   ├── components/
│   │   ├── ExamConfigModal.jsx    # Exam configuration modal
│   │   └── ScoreCard.jsx          # Score display & answer review
│   ├── layout/
│   │   └── AppLayout.jsx          # Main layout with header
│   ├── pages/
│   │   ├── LandingPage.jsx        # Home page with mode selection
│   │   ├── LearningMode.jsx       # Learning mode implementation
│   │   └── ExamMode.jsx           # Exam mode implementation
│   ├── utils/
│   │   └── helpers.js             # Utility functions (shuffle, timer)
│   ├── Questions.json             # 45 technical MCQs with correct answers
│   ├── App.jsx                    # Root component with routing
│   ├── main.jsx                   # Entry point
│   └── index.css                  # Global styles
├── public/
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── postcss.config.js
```

## Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd "SECTION - 3 ( Technical MCQ )/quiz-app"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` directory.

## Question Data Format

Each question in `Questions.json` follows this structure:

```json
{
  "question_id": "TECH_001",
  "question": "Question text here?",
  "options": [
    "Option A",
    "Option B",
    "Option C",
    "Option D"
  ],
  "correct_answer": 3,
  "tags": ["SQL", "DBMS"]
}
```

- `correct_answer` is **zero-indexed** (0 for first option, 1 for second, etc.)
- Tags categorize questions by subject

## Key Features Explained

### Fisher-Yates Shuffle
Questions are randomized using the Fisher-Yates algorithm for maximum unpredictability:
```javascript
export function shuffleArray(array) {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}
```

### Timer Calculation
Timer is automatically calculated based on question count:
- Formula: `Math.floor(questionCount * 0.5)` minutes
- Examples:
  - 15 questions = 7 minutes
  - 30 questions = 15 minutes
  - 45 questions = 22 minutes

### Responsive Question Navigator
- **Desktop (lg+)**: Sidebar with 5-column grid of question numbers
- **Mobile**: Bottom sheet modal with 6-column grid
- **Visual feedback**: Answered questions appear in green

## Color System

### Question States
- **Unanswered**: Default border, white background
- **Selected**: Blue border with ring (`border-primary ring-2 ring-primary/40`)
- **Correct**: Green background (`bg-emerald-50 border-emerald-200`)
- **Incorrect**: Red background (`bg-rose-50 border-rose-200`)
- **Current**: Blue ring around question number

### Timer Colors
- **Normal**: Blue (`text-primary`)
- **Warning (< 5 min)**: Red (`text-rose-600`)

## Customization

### Modify Timer Formula
Edit `src/utils/helpers.js`:
```javascript
export function calculateTimer(questionCount) {
  // Change 0.5 to your desired minutes per question
  return Math.floor(questionCount * 0.5) * 60
}
```

### Add More Questions
Add to `src/Questions.json` following the existing format.

### Change Color Theme
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    DEFAULT: '#2563eb',  // Change this
    light: '#60a5fa',
    dark: '#1d4ed8'
  }
}
```

## Topics Covered

The 45 questions span 8 technical domains:
- **Cloud Computing** (8 questions)
- **Computer Networks** (7 questions)
- **Cybersecurity** (6 questions)
- **Data Structures & Algorithms** (6 questions)
- **DBMS** (4 questions)
- **OOP & Programming** (5 questions)
- **Software Testing** (3 questions)
- **Operating Systems** (2 questions)
- **Others** (4 questions)

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## License

This project is part of Deloitte NLA Gateway 2 preparation materials.

## Author

Created for technical MCQ practice and exam preparation.
