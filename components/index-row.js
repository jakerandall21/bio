import Link from 'next/link'
import { ProjectMark } from './project-mark'
import { Arrow, External } from './marks'

export function Project({ project }) {
  return (
    <Link className="index-row project" href={`/projects/${project.slug}`}>
      <ProjectMark project={project} />
      <h3>{project.name}</h3>
      <span className="leader" />
      <span className="meta">{project.description}</span>
      <Arrow />
    </Link>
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
