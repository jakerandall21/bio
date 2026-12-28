import { ViewTransition } from 'react'
import { Mark } from './marks'

export function ProjectMark({ project }) {
  return (
    <ViewTransition name={`mark-${project.slug}`} share="project-mark" default="none">
      <span className="project-mark"><Mark name={project.name} /></span>
    </ViewTransition>
  )
}
