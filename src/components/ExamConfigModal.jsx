import { useState } from 'react'
import { X } from 'lucide-react'
import { calculateTimer } from '../utils/helpers'
import questionsData from '../Questions.json'

export default function ExamConfigModal({ onClose, onStart }) {
  const [questionCount, setQuestionCount] = useState(30)
  const [customQuestionCount, setCustomQuestionCount] = useState(null)
  const [customTimer, setCustomTimer] = useState(null)

  const maxQuestions = questionsData.length
  const activeQuestionCount = customQuestionCount || questionCount
  const defaultTimer = Math.floor(calculateTimer(activeQuestionCount) / 60)

  const handleStart = () => {
    onStart({
      questionCount: activeQuestionCount,
      timerSeconds: customTimer ? customTimer * 60 : calculateTimer(activeQuestionCount)
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-surface shadow-2xl dark:bg-slate-900">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-surface-border px-6 py-4 dark:border-slate-800">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
            Configure Exam
          </h3>
          <button
            onClick={onClose}
            className="rounded-full p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-6 space-y-6">
          {/* Question Count */}
          <div>
            <label className="text-sm font-medium text-slate-900 dark:text-slate-100 mb-3 block">
              Number of Questions
            </label>
            <div className="grid grid-cols-3 gap-3 mb-3">
              {[25, 50, 95].map((count) => (
                <button
                  key={count}
                  onClick={() => {
                    setQuestionCount(count)
                    setCustomQuestionCount(null)
                  }}
                  className={`rounded-lg border px-4 py-3 text-sm font-medium transition ${
                    questionCount === count && !customQuestionCount
                      ? 'border-primary bg-primary/5 text-primary ring-2 ring-primary/40'
                      : 'border-surface-border text-slate-600 hover:border-primary dark:border-slate-700 dark:text-slate-300'
                  }`}
                >
                  {count}
                </button>
              ))}
            </div>
            <div className="relative">
              <input
                type="number"
                min="1"
                max={maxQuestions}
                value={customQuestionCount || ''}
                onChange={(e) => {
                  const value = e.target.value ? parseInt(e.target.value) : null
                  if (value && value > maxQuestions) {
                    setCustomQuestionCount(maxQuestions)
                  } else {
                    setCustomQuestionCount(value)
                  }
                }}
                placeholder={`Custom (max ${maxQuestions})`}
                className="w-full rounded-lg border border-surface-border px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              />
              {customQuestionCount && (
                <button
                  onClick={() => setCustomQuestionCount(null)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Timer Configuration */}
          <div>
            <label className="text-sm font-medium text-slate-900 dark:text-slate-100 mb-3 block">
              Timer (minutes)
            </label>
            <div className="space-y-3">
              <button
                onClick={() => setCustomTimer(null)}
                className={`w-full rounded-lg border px-4 py-3 text-left text-sm font-medium transition ${
                  customTimer === null
                    ? 'border-primary bg-primary/5 text-primary ring-2 ring-primary/40'
                    : 'border-surface-border text-slate-600 hover:border-primary dark:border-slate-700 dark:text-slate-300'
                }`}
              >
                <div className="flex justify-between items-center">
                  <span>Auto (0.5 min per question)</span>
                  <span className="text-primary font-semibold">{defaultTimer} mins</span>activeQ
                </div>
              </button>

              <div className="relative">
                <input
                  type="number"
                  min="1"
                  max="60"
                  value={customTimer || ''}
                  onChange={(e) => setCustomTimer(e.target.value ? parseInt(e.target.value) : null)}
                  placeholder="Custom timer"
                  className="w-full rounded-lg border border-surface-border px-4 py-3 text-sm focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
                {customTimer && (
                  <button
                    onClick={() => setCustomTimer(null)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Summary */}
          <div className="rounded-lg bg-slate-50 p-4 dark:bg-slate-800">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              You will attempt <span className="font-semibold text-slate-900 dark:text-slate-100">{questionCount} questions</span> with{' '}
              <span className="font-semibold text-slate-900 dark:text-slate-100">
                {customTimer || defaultTimer} minutes
              </span>{' '}
              on the clock.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 border-t border-surface-border px-6 py-4 dark:border-slate-800">
          <button
            onClick={onClose}
            className="rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-slate-600 hover:border-primary hover:text-primary dark:border-slate-700 dark:text-slate-300"
          >
            Cancel
          </button>
          <button
            onClick={handleStart}
            className="rounded-lg bg-primary px-6 py-2 text-sm font-semibold text-white hover:bg-primary-dark focus:outline-none focus:ring-2 focus:ring-primary/40"
          >
            Start Exam
          </button>
        </div>
      </div>
    </div>
  )
}
