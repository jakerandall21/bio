import projects from '../content/projects.json'
import { sapphire } from '../content/site'
import { Mark, External } from '../components/marks'

export const metadata = { alternates: { canonical: '/' } }

function Project({ project }) {
  const { name, url, description, action } = project
  const identity = <><Mark name={name} /><h3>{name}</h3></>
  if (project.private || !url) {
    return (
      <div className="project">
        {identity}
        <p>{description}</p>
        {project.private && (
          <span className="private" title="Private project">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor"
              strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="5" y="10" width="14" height="11" rx="2.5" />
              <path d="M8 10V7a4 4 0 0 1 8 0v3" />
            </svg>
            <span>Private</span>
          </span>
        )}
      </div>
    )
  }

  return (
    <a className="project" href={url} target="_blank" rel="noopener noreferrer">
      {identity}
      <p>{description}</p>
      <span className="out"><span>{action}</span><External /></span>
    </a>
  )
}

export default function Home() {
  return (
    <>
      <section className="intro" aria-labelledby="name">
        <div className="intro-text">
          <h1 id="name">Jake Randall</h1>
          <p>I research technology companies at <a href={sapphire}>Sapphire Ventures</a>. I also build software and games.</p>
          <div className="location">
            <svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none"
              stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
              <path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>
            </svg>
            Austin, Texas
          </div>
        </div>
        <img className="ridge" width="1860" height="846" fetchPriority="high" src="/assets/ridge.webp"
          alt="A skier in a red jacket carving a turn below a mountain ridge." />
      </section>
      <section className="index" aria-labelledby="project-heading">
        <h2 className="section-label" id="project-heading">Selected projects</h2>
        <ul>
          {projects.map(project => <li key={project.name}><Project project={project} /></li>)}
        </ul>
      </section>
    </>
  )
}
