import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { BookOpen, Trophy, FileQuestion, Clock, Award } from 'lucide-react'
import ExamConfigModal from '../components/ExamConfigModal'
import questionsData from '../Questions.json'

export default function LandingPage() {
  const navigate = useNavigate()
  const [showExamConfig, setShowExamConfig] = useState(false)

  const handleLearningMode = () => {
    navigate('/learning')
  }

  const handleExamMode = () => {
    setShowExamConfig(true)
  }

  const handleStartExam = (config) => {
    navigate('/exam', { state: config })
    setShowExamConfig(false)
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      {/* Hero Section */}
      <div className="text-center py-12">
        <h1 className="text-4xl font-bold text-slate-900 dark:text-slate-100 mb-4">
          Technical MCQ Challenge
        </h1>
        <p className="text-lg text-slate-600 dark:text-slate-300 mb-2">
          Test your knowledge across multiple technical domains
        </p>
        <p className="text-sm text-slate-500 dark:text-slate-400">
          Choose your learning style below
        </p>
      </div>

      {/* Mode Selection Cards */}
      <div className="grid gap-6 md:grid-cols-2 max-w-4xl mx-auto mb-12">
        {/* Learning Mode Card */}
        <div
          onClick={handleLearningMode}
          className="rounded-2xl border border-surface-border bg-surface p-8 shadow-card transition hover:-translate-y-0.5 hover:shadow-lg cursor-pointer dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="w-12 h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mb-4">
            <BookOpen className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">
            Learning Mode
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
            Practice with instant feedback. See correct answers immediately and learn at your own pace.
          </p>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              One question at a time
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              Instant answer feedback
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              No time pressure
            </li>
          </ul>
        </div>

        {/* Exam Mode Card */}
        <div
          onClick={handleExamMode}
          className="rounded-2xl border border-surface-border bg-surface p-8 shadow-card transition hover:-translate-y-0.5 hover:shadow-lg cursor-pointer dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="w-12 h-12 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center mb-4">
            <Trophy className="h-6 w-6 text-primary" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 dark:text-slate-100 mb-2">
            Exam Mode
          </h3>
          <p className="text-sm text-slate-600 dark:text-slate-300 mb-4">
            Simulate real exam conditions. Questions are randomized with a countdown timer.
          </p>
          <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              Randomized questions
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              Timed challenge
            </li>
            <li className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              Scorecard at the end
            </li>
          </ul>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid gap-4 md:grid-cols-3 max-w-4xl mx-auto">
        <div className="rounded-2xl border border-surface-border bg-surface p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-primary/10 dark:bg-primary/20 flex items-center justify-center">
              <FileQuestion className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{questionsData.length}</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">Total Questions</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-surface-border bg-surface p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center">
              <Award className="h-5 w-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">8</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">Topics Covered</p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-surface-border bg-surface p-6 shadow-card dark:border-slate-800 dark:bg-slate-900">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center">
              <Clock className="h-5 w-5 text-rose-600 dark:text-rose-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900 dark:text-slate-100">{Math.floor(questionsData.length * 0.5)}</p>
              <p className="text-xs text-slate-600 dark:text-slate-400">Max Time (mins)</p>
            </div>
          </div>
        </div>
      </div>

      {/* Exam Config Modal */}
      {showExamConfig && (
        <ExamConfigModal
          onClose={() => setShowExamConfig(false)}
          onStart={handleStartExam}
        />
      )}
    </div>
  )
}
