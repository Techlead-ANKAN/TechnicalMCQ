import { useState, useEffect } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Clock, Home } from 'lucide-react'
import clsx from 'clsx'
import { shuffleArray, formatTime } from '../utils/helpers'
import questionsData from '../Questions.json'
import ScoreCard from '../components/ScoreCard'

export default function ExamMode() {
  const location = useLocation()
  const navigate = useNavigate()
  const config = location.state || { questionCount: 30, timerSeconds: 900 }

  const [questions, setQuestions] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [timeRemaining, setTimeRemaining] = useState(config.timerSeconds)
  const [showScoreCard, setShowScoreCard] = useState(false)

  // Initialize shuffled questions
  useEffect(() => {
    const shuffled = shuffleArray(questionsData)
    const selected = shuffled.slice(0, config.questionCount)
    setQuestions(selected)
  }, [config.questionCount])

  // Timer countdown
  useEffect(() => {
    if (timeRemaining <= 0) {
      handleSubmitExam()
      return
    }

    const timer = setInterval(() => {
      setTimeRemaining((prev) => prev - 1)
    }, 1000)

    return () => clearInterval(timer)
  }, [timeRemaining])

  if (questions.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <p className="text-lg font-medium text-slate-600 dark:text-slate-300">
            Loading questions...
          </p>
        </div>
      </div>
    )
  }

  const currentQuestion = questions[currentIndex]
  const answeredCount = Object.keys(answers).length

  const handleAnswerSelect = (optionIndex) => {
    setAnswers((prev) => ({
      ...prev,
      [currentIndex]: optionIndex
    }))
  }

  const handleSubmitAnswer = () => {
    if (answers[currentIndex] !== undefined) {
      // Move to next question after submitting
      if (currentIndex < questions.length - 1) {
        setCurrentIndex(currentIndex + 1)
      }
    }
  }

  const handleSubmitExam = () => {
    setShowScoreCard(true)
  }

  const calculateResults = () => {
    let correct = 0
    let incorrect = 0
    let skipped = 0

    questions.forEach((question, index) => {
      if (answers[index] === undefined) {
        skipped++
      } else if (answers[index] === question.correct_answer) {
        correct++
      } else {
        incorrect++
      }
    })

    return { correct, incorrect, skipped }
  }

  const handleBackToHome = () => {
    navigate('/')
  }

  const handleRetry = () => {
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-surface-muted dark:bg-slate-950">
      {/* Top Header with Timer */}
      <div className="sticky top-0 bg-surface dark:bg-slate-900 border-b border-surface-border dark:border-slate-800 p-4 z-20">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          {/* Timer */}
          <div className="flex items-center gap-2">
            <Clock className={clsx(
              'h-5 w-5',
              timeRemaining < 300 ? 'text-rose-600' : 'text-primary'
            )} />
            <span className={clsx(
              'text-lg font-mono font-semibold',
              timeRemaining < 300 ? 'text-rose-600 dark:text-rose-400' : 'text-slate-900 dark:text-slate-100'
            )}>
              {formatTime(timeRemaining)}
            </span>
          </div>

          {/* Progress & Submit */}
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-600 dark:text-slate-300 hidden sm:block">
              {answeredCount}/{questions.length} answered
            </span>
            <button
              onClick={handleSubmitExam}
              className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary/40"
            >
              Submit Quiz
            </button>
          </div>
        </div>
      </div>

      {/* Main Layout */}
      <div className="flex max-w-7xl mx-auto">
        {/* Question Progress Sidebar (Desktop) */}
        <aside className="hidden lg:block w-64 border-r border-surface-border bg-surface dark:border-slate-800 dark:bg-slate-900 min-h-[calc(100vh-73px)] overflow-y-auto">
          <div className="p-4">
            <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400 mb-3">
              Progress
            </h3>
            <div className="grid grid-cols-5 gap-2">
              {questions.map((_, index) => (
                <div
                  key={index}
                  className={clsx(
                    'aspect-square rounded-lg text-sm font-medium flex items-center justify-center',
                    currentIndex === index && 'ring-2 ring-primary',
                    answers[index] !== undefined
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  )}
                >
                  {index + 1}
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Question Content Area */}
        <main className="flex-1 p-6">
          <div className="max-w-3xl mx-auto">
            <div className="rounded-2xl border border-surface-border bg-surface p-8 shadow-card dark:border-slate-800 dark:bg-slate-900">
              {/* Question Number & Tags */}
              <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Question {currentIndex + 1} of {questions.length}
                  </span>
                  {currentQuestion.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Question Text */}
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100 mb-6">
                {currentQuestion.question}
              </h2>

              {/* Options */}
              <div className="space-y-3 mb-6">
                {currentQuestion.options.map((option, index) => (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    className={clsx(
                      'w-full rounded-lg border p-4 text-left text-sm transition',
                      answers[currentIndex] === index
                        ? 'border-2 border-primary bg-primary/5 ring-2 ring-primary/40'
                        : 'border-surface-border bg-surface hover:border-primary hover:bg-surface-muted dark:border-slate-700 dark:hover:border-primary'
                    )}
                  >
                    <div className="flex items-start gap-3">
                      <span className="font-medium text-slate-500 dark:text-slate-400 flex-shrink-0">
                        {String.fromCharCode(65 + index)}.
                      </span>
                      <span className="flex-1">{option}</span>
                    </div>
                  </button>
                ))}
              </div>

              {/* Submit Answer Button */}
              <div className="flex justify-center">
                <button
                  onClick={() => {
                    if (currentIndex === questions.length - 1) {
                      handleSubmitExam()
                    } else {
                      handleSubmitAnswer()
                    }
                  }}
                  disabled={answers[currentIndex] === undefined}
                  className="rounded-lg bg-primary px-8 py-3 text-sm font-semibold text-white hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-primary/40"
                >
                  {currentIndex === questions.length - 1 ? 'Submit & Finish' : 'Submit & Next'}
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* Mobile Progress View */}
      <div className="lg:hidden fixed bottom-20 right-4 z-10">
        <div className="rounded-full bg-surface border-2 border-surface-border px-4 py-2 shadow-lg dark:bg-slate-900 dark:border-slate-700">
          <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {currentIndex + 1}/{questions.length}
          </span>
        </div>
      </div>

      {/* Score Card Modal */}
      {showScoreCard && (
        <ScoreCard
          results={calculateResults()}
          totalQuestions={questions.length}
          onRetry={handleRetry}
          onHome={handleBackToHome}
          questions={questions}
          answers={answers}
        />
      )}
    </div>
  )
}
