import Link from 'next/link'
import { notFound } from 'next/navigation'
import { pageMetadata } from '../../metadata'
import projects from '../../../content/projects.json'
import { ProjectMark } from '../../../components/project-mark'
import { Arrow, External } from '../../../components/marks'
import { Screenshot } from '../../../components/screenshot'

export const dynamicParams = false

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }))
}

async function getProject(params) {
  const { slug } = await params
  const project = projects.find(item => item.slug === slug)
  if (!project) notFound()
  return project
}

export async function generateMetadata({ params }) {
  const project = await getProject(params)
  return pageMetadata(`/projects/${project.slug}`, project.name, project.story, project)
}

export default async function ProjectPage({ params }) {
  const project = await getProject(params)
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  const { name, slug, url, action, story, alt, caption } = project
  return (
    <article className="frame project-page" data-project={slug}>
      <div className="project-head">
        <h1><ProjectMark project={project} />{name}</h1>
        {url.startsWith('/') ?
          <Link className="launch" href={url}>{action} <Arrow /></Link> :
          <a className="launch" href={url} target="_blank" rel="noopener noreferrer">
            {action} <External /><span className="sr"> (opens in a new tab)</span>
          </a>}
      </div>
      <p className="deck">{story}</p>
      <figure>
        <Screenshot slug={slug} name={name} alt={alt} />
        {caption && <figcaption>{caption}</figcaption>}
      </figure>
      <nav className="project-links" aria-label="Browse projects">
        <Link href="/#projects"><Arrow back />All projects</Link>
        <Link href={`/projects/${next.slug}`} rel="next">Next<span className="sr"> project</span> · {next.name}<Arrow /></Link>
      </nav>
    </article>
  )
}
