import { Mark, External } from './marks'

export function Lock() {
  return (
    <span className="private" title="Private project">
      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor"
        strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="5" y="10" width="14" height="11" rx="2.5" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
      </svg>
      <span className="sr">Private</span>
    </span>
  )
}

export function Project({ project }) {
  const { name, url, description, action } = project
  const text = (
    <>
      <Mark name={name} />
      <h3>{name}</h3>
      <span className="leader" />
      <span className="meta">{description}</span>
    </>
  )
  if (project.private || !url) {
    return <div className="index-row project">{text}<Lock /></div>
  }
  return (
    <a className="index-row project" href={url} target="_blank" rel="noopener noreferrer">
      {text}
      <span className="sr">{`${action} ${name} in a new tab`}</span>
      <External />
    </a>
  )
}

export function Essay({ essay }) {
  const parts = essay.title.match(/^(.+? \d+): (.+)$/)
  const [, series, headline] = parts || [null, null, essay.title]
  return (
    <a href={essay.url} className="index-row essay" target="_blank" rel="noopener noreferrer">
      <h3>{headline}</h3>
      <span className="leader" />
      <span className="meta">
        {series && <span className="series">{series}</span>}
        <time>{essay.date}</time>
      </span>
      <External />
    </a>
  )
}
