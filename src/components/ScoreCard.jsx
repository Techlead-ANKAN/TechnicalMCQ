import { useState } from 'react'
import { Award, Home, RotateCcw, CheckCircle, XCircle } from 'lucide-react'
import clsx from 'clsx'

export default function ScoreCard({ results, totalQuestions, onRetry, onHome, questions, answers }) {
  const [showReview, setShowReview] = useState(false)
  const { correct, incorrect, skipped } = results
  const percentage = Math.round((correct / totalQuestions) * 100)

  if (showReview) {
    return (
      <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/50">
        <div className="min-h-screen px-4 py-8">
          <div className="max-w-4xl mx-auto">
            <div className="rounded-2xl border border-surface-border bg-surface p-8 shadow-2xl dark:border-slate-800 dark:bg-slate-900">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                  Review Answers
                </h2>
                <button
                  onClick={() => setShowReview(false)}
                  className="rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-slate-600 hover:border-primary hover:text-primary dark:border-slate-700 dark:text-slate-300"
                >
                  Back to Score
                </button>
              </div>

              {/* Questions Review */}
              <div className="space-y-6">
                {questions.map((question, qIndex) => {
                  const userAnswer = answers[qIndex]
                  const isCorrect = userAnswer === question.correct_answer
                  const isSkipped = userAnswer === undefined

                  return (
                    <div
                      key={qIndex}
                      className={clsx(
                        'rounded-xl border p-6',
                        isCorrect && 'border-emerald-200 bg-emerald-50/60 dark:border-emerald-900/60 dark:bg-emerald-900/20',
                        !isCorrect && !isSkipped && 'border-rose-200 bg-rose-50/60 dark:border-rose-900/60 dark:bg-rose-900/20',
                        isSkipped && 'border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800'
                      )}
                    >
                      {/* Question Header */}
                      <div className="flex items-start justify-between gap-4 mb-3">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                              Question {qIndex + 1}
                            </span>
                            {question.tags.map((tag, tIndex) => (
                              <span
                                key={tIndex}
                                className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                            {question.question}
                          </p>
                        </div>
                        <div className="flex-shrink-0">
                          {isSkipped ? (
                            <span className="text-xs px-2 py-1 rounded-full bg-slate-200 text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                              Skipped
                            </span>
                          ) : isCorrect ? (
                            <CheckCircle className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
                          ) : (
                            <XCircle className="h-6 w-6 text-rose-600 dark:text-rose-400" />
                          )}
                        </div>
                      </div>

                      {/* Options */}
                      <div className="space-y-2 mt-4">
                        {question.options.map((option, oIndex) => {
                          const isUserAnswer = userAnswer === oIndex
                          const isCorrectAnswer = question.correct_answer === oIndex

                          return (
                            <div
                              key={oIndex}
                              className={clsx(
                                'rounded-lg border p-3 text-sm',
                                isCorrectAnswer && 'border-emerald-500 bg-emerald-50 dark:border-emerald-600 dark:bg-emerald-900/20',
                                isUserAnswer && !isCorrectAnswer && 'border-rose-500 bg-rose-50 dark:border-rose-600 dark:bg-rose-900/20',
                                !isCorrectAnswer && !isUserAnswer && 'border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-800'
                              )}
                            >
                              <div className="flex items-start gap-3">
                                <span className="font-medium text-slate-500 dark:text-slate-400 flex-shrink-0">
                                  {String.fromCharCode(65 + oIndex)}.
                                </span>
                                <span className={clsx(
                                  'flex-1',
                                  isCorrectAnswer && 'font-medium text-emerald-700 dark:text-emerald-300',
                                  isUserAnswer && !isCorrectAnswer && 'text-rose-700 dark:text-rose-300'
                                )}>
                                  {option}
                                </span>
                                {isCorrectAnswer && (
                                  <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-200 text-emerald-700 dark:bg-emerald-800 dark:text-emerald-200 flex-shrink-0">
                                    Correct
                                  </span>
                                )}
                                {isUserAnswer && !isCorrectAnswer && (
                                  <span className="text-xs px-2 py-0.5 rounded-full bg-rose-200 text-rose-700 dark:bg-rose-800 dark:text-rose-200 flex-shrink-0">
                                    Your answer
                                  </span>
                                )}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Footer Actions */}
              <div className="flex justify-center gap-3 mt-8 pt-6 border-t border-surface-border dark:border-slate-700">
                <button
                  onClick={onHome}
                  className="inline-flex items-center gap-2 rounded-lg border border-surface-border px-6 py-2 text-sm font-medium text-slate-600 hover:border-primary hover:text-primary dark:border-slate-700 dark:text-slate-300"
                >
                  <Home className="h-4 w-4" />
                  Home
                </button>
                <button
                  onClick={onRetry}
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-2 text-sm font-semibold text-white hover:bg-primary-dark"
                >
                  <RotateCcw className="h-4 w-4" />
                  Try Again
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 px-4 overflow-y-auto py-8">
      <div className="max-w-2xl w-full">
        <div className="rounded-2xl border border-surface-border bg-surface p-8 shadow-2xl dark:border-slate-800 dark:bg-slate-900 text-center">
          {/* Success Icon */}
          <div className="w-20 h-20 mx-auto rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center mb-6">
            <Award className="h-10 w-10 text-emerald-600 dark:text-emerald-400" />
          </div>

          {/* Score */}
          <h2 className="text-3xl font-bold text-slate-900 dark:text-slate-100 mb-2">
            Quiz Complete!
          </h2>
          <p className="text-5xl font-bold text-primary mb-2">
            {correct}/{totalQuestions}
          </p>
          <p className="text-lg text-slate-600 dark:text-slate-300 mb-8">
            You scored {percentage}%
          </p>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="p-4 rounded-lg bg-emerald-50 dark:bg-emerald-900/20">
              <div className="text-2xl font-bold text-emerald-600 dark:text-emerald-400">
                {correct}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400">Correct</div>
            </div>
            <div className="p-4 rounded-lg bg-rose-50 dark:bg-rose-900/20">
              <div className="text-2xl font-bold text-rose-600 dark:text-rose-400">
                {incorrect}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400">Incorrect</div>
            </div>
            <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800">
              <div className="text-2xl font-bold text-slate-600 dark:text-slate-300">
                {skipped}
              </div>
              <div className="text-xs text-slate-600 dark:text-slate-400">Skipped</div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button
              onClick={() => setShowReview(true)}
              className="rounded-lg border border-surface-border px-6 py-2 text-sm font-medium text-slate-600 hover:border-primary hover:text-primary dark:border-slate-700 dark:text-slate-300"
            >
              Review Answers
            </button>
            <button
              onClick={onRetry}
              className="rounded-lg bg-primary px-6 py-2 text-sm font-semibold text-white hover:bg-primary-dark"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
