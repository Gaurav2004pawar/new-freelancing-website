import { useEffect, useState } from 'react'

function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    function updateProgress() {
      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0)
    }

    updateProgress()
    window.addEventListener('scroll', updateProgress, { passive: true })
    window.addEventListener('resize', updateProgress)

    return () => {
      window.removeEventListener('scroll', updateProgress)
      window.removeEventListener('resize', updateProgress)
    }
  }, [])

  return (
    <div aria-label="Page reading progress" className="pointer-events-none fixed inset-x-0 top-0 z-50 h-1 bg-transparent">
      <div
        aria-valuemax="100"
        aria-valuemin="0"
        aria-valuenow={Math.round(progress * 100)}
        className="h-full origin-left rounded-r-full bg-gradient-to-r from-violet-600 via-fuchsia-500 to-orange-400 transition-transform duration-150"
        role="progressbar"
        style={{ transform: `scaleX(${progress})` }}
      />
    </div>
  )
}

export default ScrollProgress
