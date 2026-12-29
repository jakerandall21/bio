'use client'

import { useEffect, useRef, useState } from 'react'
import projects from '../content/projects.json'
import { jobs, civic } from '../content/experience.json'
import Link from 'next/link'
import { External } from './marks'

const groups = ['All', 'Projects', 'Writing', 'Work']
const buildIndex = essays => [
  ...projects.map(project => ({
    group: 'Projects', title: project.name, label: project.description,
    href: `/projects/${project.slug}`, keywords: project.story,
  })),
  ...essays.map(essay => ({
    group: 'Writing', title: essay.title, label: essay.date,
    href: essay.url, keywords: [essay.subtitle, essay.subject].join(' '),
  })),
  ...jobs.map(job => ({
    group: 'Work', title: job.name, label: job.role, href: '/work#' + job.id,
    keywords: job.examples.map(item => item.title).join(' '),
  })),
  ...civic.map(org => ({
    group: 'Work', title: org.name, label: 'Austin', href: org.url, keywords: org.description,
  })),
]

function Magnifier() {
  return (
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeLinecap="round" strokeWidth="1.8" aria-hidden="true">
      <circle cx="10.5" cy="10.5" r="7.25" /><path d="m16 16 5 5" />
    </svg>
  )
}

export function Search({ essays }) {
  const dialog = useRef(null)
  const field = useRef(null)
  const list = useRef(null)
  const trigger = useRef(null)
  const [active, setActive] = useState(false)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const terms = query.toLowerCase().trim().split(/\s+/)
  const results = !active ? [] : buildIndex(essays).filter(item => {
    if (category !== 'All' && item.group !== category) return false
    const haystack = [item.title, item.group, item.label, item.keywords].join(' ').toLowerCase()
    return terms.every(term => haystack.includes(term))
  })

  function openSearch() {
    setActive(true)
    setQuery('')
    setCategory('All')
    dialog.current.showModal()
    field.current.focus()
    list.current.scrollTop = 0
  }

  useEffect(() => {
    function shortcut(evt) {
      if (evt.defaultPrevented || evt.isComposing || document.querySelector('dialog[open]')) return
      if (evt.target.closest('input, textarea, [contenteditable]')) return
      if (((evt.metaKey || evt.ctrlKey) && evt.key.toLowerCase() === 'k') || evt.key === '/') {
        evt.preventDefault()
        trigger.current.click()
      }
    }
    window.addEventListener('keydown', shortcut)
    return () => window.removeEventListener('keydown', shortcut)
  }, [])

  function navigate(event) {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    const links = [field.current, ...list.current.querySelectorAll('a')]
    const current = links.indexOf(event.target)
    if (current < 0) return
    event.preventDefault()
    const step = event.key === 'ArrowDown' ? 1 : -1
    links[(current + step + links.length) % links.length].focus()
  }

  return (
    <>
      <button className="search-trigger" type="button" title="Search (⌘K or Ctrl+K)"
        aria-label="Search site" aria-keyshortcuts="Meta+k Control+k /" aria-haspopup="dialog"
        ref={trigger} onClick={openSearch}>
        <Magnifier />
      </button>
      <dialog ref={dialog} aria-label="Search site" className="search" onKeyDown={navigate} onClose={() => setActive(false)}
        onClick={event => { if (event.target === dialog.current) dialog.current.close() }}>
        <div className="search-shell">
          <div className="search-box">
            <Magnifier />
            <input type="search" ref={field} placeholder="Search the site"
              aria-label="Search projects, writing, and work" value={query} onChange={event => {
                setQuery(event.target.value)
                list.current.scrollTop = 0
              }}
              onKeyDown={event => {
                if (event.key === 'Enter' && !event.nativeEvent.isComposing && results[0]?.href) {
                  // Closing the dialog restores focus to the trigger. Don't activate it again.
                  event.preventDefault()
                  list.current.querySelector('a')?.click()
                }
                if (event.key === 'Escape') {
                  event.preventDefault()
                  dialog.current.close()
                }
              }} />
            <button className="close" type="button" aria-label="Close search" onClick={() => dialog.current.close()}>
              <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.6">
                <path d="m5 5 14 14M19 5 5 19"/>
              </svg>
            </button>
          </div>
          <div className="filters" role="group" aria-label="Search in">
            {groups.map(group => (
              <button type="button" key={group} aria-pressed={category === group}
                onClick={() => {
                  setCategory(group)
                  list.current.scrollTop = 0
                  field.current.focus()
                }}>{group}</button>
            ))}
          </div>
          <span className="sr" role="status">{results.length} results</span>
          <ul className="results" ref={list}>
            {active && results.length === 0 && <li className="empty">No matches. Try another search.</li>}
            {results.map(item => {
              const body = <span>{item.title}<small>{item.label}</small></span>
              const external = item.href.startsWith('https:')
              return (
                <li key={item.title}>
                  {item.group === 'Projects' ? (
                    <Link href={item.href} onClick={() => dialog.current.close()}>{body}</Link>
                  ) : (
                    <a href={item.href} onClick={() => dialog.current.close()}
                      target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>
                      {body}{external && <External />}
                    </a>
                  )}
                </li>
              )
            })}
          </ul>
        </div>
      </dialog>
    </>
  )
}
