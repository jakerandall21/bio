import Link from 'next/link'
import { ProjectMark } from './project-mark'
import { Arrow, External } from './marks'

export function Project({ project }) {
  return (
    <Link className="index-row project" data-project={project.slug} href={`/projects/${project.slug}`}>
      <ProjectMark project={project} />
      <h3>{project.name}</h3>
      <span className="leader" />
      <span className="meta">{project.description}</span>
      <Arrow />
    </Link>
  )
}

export function essayTitle(title) {
  const parts = title.match(/^(.+? \d+): (.+)$/)
  return parts ? { series: parts[1], headline: parts[2] } : { headline: title }
}

export function Essay({ essay }) {
  const { series, headline } = essayTitle(essay.title)
  return (
    <a href={essay.url} className="index-row essay" target="_blank" rel="noopener noreferrer">
      <h3>{headline}</h3>
      <span className="leader" />
      <span className="meta">
        {series && <span className="series">{series}</span>}
        <time dateTime={new Date(essay.date).toISOString().slice(0, 10)}>{essay.date}</time>
      </span>
      <External />
    </a>
  )
}
