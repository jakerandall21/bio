'use client'

import { useRef } from 'react'

export function Screenshot({ slug, name, alt }) {
  const dialog = useRef(null)
  function enlarge(event) {
    const start = event.currentTarget.getBoundingClientRect()
    const viewer = dialog.current
    viewer.showModal()
    viewer.scrollTop = 0
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    // Expand from the visible screenshot, even if the page has scrolled.
    const end = viewer.getBoundingClientRect()
    const x = start.left + start.width / 2 - (end.left + end.width / 2)
    const y = start.top + start.height / 2 - (end.top + end.height / 2)
    viewer.animate([
      { transform: `translate(${x}px, ${y}px) scale(${start.width / end.width})` },
      { transform: 'none' },
    ], { duration: 270, easing: getComputedStyle(viewer).getPropertyValue('--ease') })
  }

  const path = '/assets/projects/' + slug
  const image = (
    <picture>
      <source media="(max-width: 35rem)" srcSet={path + '-mobile.webp'} width="780"
        height={slug === 'tacit' ? 1156 : 1500} />
      <img src={path + '.webp'} alt={alt} width="2400" height="1620" fetchPriority="high" />
    </picture>
  )
  return (
    <>
      <button type="button" className="screenshot" aria-haspopup="dialog"
        aria-label={`Enlarge ${name} screenshot`} onClick={enlarge}>
        {image}
        <span className="enlarge" aria-hidden="true">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 4h6v6m0-6-7 7M10 20H4v-6m0 6 7-7"/>
          </svg>
        </span>
      </button>
      <dialog className="lightbox" ref={dialog} aria-label={name + ' screenshot'}
        onClick={() => dialog.current.close()}>
        <button type="button" className="close" aria-label="Close screenshot">
          <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6">
            <path d="m5 5 14 14M19 5 5 19"/>
          </svg>
        </button>
        {image}
      </dialog>
    </>
  )
}
