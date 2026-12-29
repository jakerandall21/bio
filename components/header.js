'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Search } from './search'
import { pages, calendar, email, linkedIn } from '../content/site'

function Signature() {
  return (
    <svg aria-hidden="true" className="signature" viewBox="0 0 84 58" fill="none"
      stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
      <path pathLength="1" d="M5 22C12 13 31 5 41 5C44 5 44 7 42 10C37 19 22 48 10 52C-1 55 6 36 34 27C40 25 54 22 59 22" strokeWidth="3.3"/>
      <path pathLength="1" d="M30 23C43 11 58 6 69 7C81 9 67 22 49 27C46 28 45 29 48 30C59 34 61 47 80 44M56 14C52 23 44 35 39 44" strokeWidth="3.3"/>
    </svg>
  )
}

function Contact() {
  const dialog = useRef(null)
  const [message, setMessage] = useState('')
  async function copy() {
    try {
      await navigator.clipboard.writeText(email)
      setMessage('Copied')
    } catch {
      setMessage('Select the address to copy it')
    }
  }
  return (
    <>
      <a className="contact" href={'mailto:' + email} aria-haspopup="dialog"
        onClick={event => {
          if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
          event.preventDefault()
          setMessage('')
          dialog.current.showModal()
        }}>
        <span>Contact</span>
        <svg className="mail" aria-hidden="true" viewBox="0 0 24 24" width="19" height="19" stroke="currentColor" strokeWidth="1.65" fill="none">
          <rect x="2" y="4.5" width="20" height="15" rx="3" />
          <path d="m3 6 9 7 9-7" />
        </svg>
      </a>
      <dialog ref={dialog} aria-labelledby="contact-title" onClick={event => {
        if (event.target === dialog.current) dialog.current.close()
      }}>
        <div className="contact-body">
          <button type="button" className="close" aria-label="Close contact details"
            onClick={() => dialog.current.close()}>
            <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.5">
              <path d="m5 5 14 14M19 5 5 19"/>
            </svg>
          </button>
          <h2 id="contact-title">Get in touch</h2>
          <div className="contact-line">
            <a href={'mailto:' + email}>{email}</a>
            <button className="copy" type="button" onClick={copy} aria-label="Copy email address">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
                <rect x="8.5" y="8.5" width="12.5" height="13" rx="2.5"/>
                <path d="M15.5 5V4A2 2 0 0 0 13.5 2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h.5"/>
              </svg>
            </button>
            <span role="status">{message}</span>
          </div>
          <a href={calendar} className="contact-line">Book a meeting <span>30 min</span></a>
          <a href={linkedIn} className="contact-line">LinkedIn <span>Jake Randall</span></a>
        </div>
      </dialog>
    </>
  )
}

export function Header({ essays }) {
  const path = usePathname()
  const sentinel = useRef(null)
  const [stuck, setStuck] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setStuck(!entry.isIntersecting))
    observer.observe(sentinel.current)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <div ref={sentinel} className="sentinel" aria-hidden="true" />
      <header className="masthead" data-stuck={stuck}>
        <div className="top frame">
          {path === '/' ?
            <a href="#top" className="monogram" aria-label="Jake Randall home"><Signature /></a> :
            <Link href="/" className="monogram" aria-label="Jake Randall home"><Signature /></Link>}
          <nav aria-label="Main">
            {pages.map(item => item.path === '/' && path === '/' ?
              <a key={item.path} href="/#projects" aria-current="page">{item.label}</a> :
              <Link key={item.path} href={item.path === '/' ? '/#projects' : item.path}
                aria-current={path === item.path ? 'page' :
                  item.path === '/' && path.startsWith('/projects/') ? 'location' : undefined}>{item.label}</Link>
            )}
          </nav>
          <Contact />
          <Search essays={essays} />
        </div>
      </header>
    </>
  )
}
