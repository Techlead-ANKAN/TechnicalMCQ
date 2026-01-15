export function shuffleArray(array) {
  // Fisher-Yates shuffle algorithm for vigorous randomization
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

export function formatTime(seconds) {
  const mins = Math.floor(seconds / 60)
  const secs = seconds % 60
  return `${mins}:${secs.toString().padStart(2, '0')}`
}

export function calculateTimer(questionCount) {
  // Formula: questionCount * 0.5 minutes, rounded down
  return Math.floor(questionCount * 0.5) * 60 // Convert to seconds
}
