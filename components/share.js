'use client'

import { useEffect, useState } from 'react'
import { usePathname } from 'next/navigation'
import { origin } from '../content/site'

export function Share() {
  const path = usePathname()
  const [feedback, setFeedback] = useState('')
  const url = new URL(path, origin).href
  useEffect(() => {
    if (!feedback) return
    const timer = setTimeout(() => setFeedback(''), 2600)
    return () => clearTimeout(timer)
  }, [feedback])
  useEffect(() => setFeedback(''), [path])

  async function share() {
    if (navigator.share) {
      try {
        await navigator.share({ url, title: document.title })
        return
      } catch (error) {
        if (error.name === 'AbortError') return
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      setFeedback('Copied')
    } catch {
      window.prompt('Copy this link', url)
    }
  }
  return (
    <button type="button" className="share" onClick={share}>
      <svg aria-hidden="true" viewBox="0 0 24 24" width="18" height="18"
        stroke="currentColor" strokeWidth="1.65" fill="none" strokeLinecap="round" strokeLinejoin="round">
        {feedback ? <path d="m4 12 5 5L20 6" /> : <>
          <path d="M4 10v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-9"/>
          <path d="M12 14V2m-4.5 4.5L12 2l4.5 4.5"/>
        </>}
      </svg>
      <span aria-live="polite">{feedback || 'Share'}</span>
    </button>
  )
}
