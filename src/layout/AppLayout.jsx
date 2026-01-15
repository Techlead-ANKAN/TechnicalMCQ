import { GraduationCap } from 'lucide-react'

export default function AppLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-surface-muted dark:bg-slate-950">
      <header className="sticky top-0 z-20 border-b border-surface-border bg-surface dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto w-full max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary">
                <GraduationCap className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                  Technical MCQ Challenge
                </h1>
                <p className="text-xs text-slate-600 dark:text-slate-400">
                  Deloitte NLA Gateway 2
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>
      
      <main className="flex-1">
        {children}
      </main>
    </div>
  )
}
