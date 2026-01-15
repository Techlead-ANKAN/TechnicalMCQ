import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { CheckCircle, Home, Filter } from 'lucide-react'
import clsx from 'clsx'
import questionsData from '../Questions.json'

export default function LearningMode() {
  const navigate = useNavigate()
  const [selectedTags, setSelectedTags] = useState([])

  // Get all unique tags
  const allTags = useMemo(() => {
    const tagsSet = new Set()
    questionsData.forEach(q => q.tags.forEach(tag => tagsSet.add(tag)))
    return Array.from(tagsSet).sort()
  }, [])

  // Filter questions by selected tags
  const filteredQuestions = useMemo(() => {
    if (selectedTags.length === 0) return questionsData
    return questionsData.filter(q => 
      selectedTags.some(tag => q.tags.includes(tag))
    )
  }, [selectedTags])

  const handleBackToHome = () => {
    navigate('/')
  }

  const toggleTag = (tag) => {
    setSelectedTags(prev => 
      prev.includes(tag) 
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    )
  }

  const clearFilters = () => {
    setSelectedTags([])
  }

  return (
    <div className="min-h-screen bg-surface-muted dark:bg-slate-950">
      {/* Header */}
      <div className="sticky top-0 bg-surface dark:bg-slate-900 border-b border-surface-border dark:border-slate-800 p-4 z-10">
        <div className="max-w-5xl mx-auto">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                Learning Mode
              </h2>
              <p className="text-xs text-slate-600 dark:text-slate-400">
                {filteredQuestions.length} of {questionsData.length} questions
              </p>
            </div>
            <button
              onClick={handleBackToHome}
              className="inline-flex items-center gap-2 rounded-lg border border-surface-border px-4 py-2 text-sm font-medium text-slate-600 hover:border-primary hover:text-primary dark:border-slate-700 dark:text-slate-300"
            >
              <Home className="h-4 w-4" />
              Home
            </button>
          </div>

          {/* Tag Filters */}
          <div className="flex items-start gap-3">
            <Filter className="h-4 w-4 text-slate-500 dark:text-slate-400 mt-2 flex-shrink-0" />
            <div className="flex-1">
              <div className="flex flex-wrap gap-2">
                {allTags.map(tag => (
                  <button
                    key={tag}
                    onClick={() => toggleTag(tag)}
                    className={clsx(
                      'text-xs px-3 py-1.5 rounded-full font-medium transition',
                      selectedTags.includes(tag)
                        ? 'bg-primary text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                    )}
                  >
                    {tag}
                  </button>
                ))}
                {selectedTags.length > 0 && (
                  <button
                    onClick={clearFilters}
                    className="text-xs px-3 py-1.5 rounded-full font-medium bg-rose-100 text-rose-700 hover:bg-rose-200 dark:bg-rose-900/30 dark:text-rose-400 dark:hover:bg-rose-900/50"
                  >
                    Clear All
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* All Questions */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        {filteredQuestions.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-600 dark:text-slate-400">No questions found with the selected tags.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredQuestions.map((question, qIndex) => (
              <div
                key={question.question_id}
                className="rounded-2xl border border-surface-border bg-surface p-6 shadow-card dark:border-slate-800 dark:bg-slate-900"
              >
                {/* Question Number & Tags */}
                <div className="flex items-center gap-2 mb-4 flex-wrap">
                  <span className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                    Question {qIndex + 1}
                  </span>
                  {question.tags.map((tag, tIndex) => (
                    <span
                      key={tIndex}
                      className="text-xs px-2 py-1 rounded-full bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Question Text */}
                <h3 className="text-base font-semibold text-slate-900 dark:text-slate-100 mb-4">
                  {question.question}
                </h3>

                {/* Options */}
                <div className="space-y-3">
                  {question.options.map((option, oIndex) => (
                    <div
                      key={oIndex}
                      className={clsx(
                        'rounded-lg border p-4 text-sm',
                        oIndex === question.correct_answer
                          ? 'border-2 border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 dark:border-emerald-600'
                          : 'border-surface-border bg-surface dark:border-slate-700'
                      )}
                    >
                      <div className="flex items-start gap-3">
                        <span className="font-medium text-slate-500 dark:text-slate-400 flex-shrink-0">
                          {String.fromCharCode(65 + oIndex)}.
                        </span>
                        <span className={clsx(
                          'flex-1',
                          oIndex === question.correct_answer && 'font-medium text-emerald-700 dark:text-emerald-300'
                        )}>
                          {option}
                        </span>
                        {oIndex === question.correct_answer && (
                          <CheckCircle className="h-5 w-5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
