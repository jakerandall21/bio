import Link from 'next/link'
import projects from '../content/projects.json'
import essays from '../content/essays.json'
import { sapphire, substack } from '../content/site'
import { Project, Essay } from '../components/index-row'
import { External } from '../components/marks'
import { pageMetadata } from './metadata'

export const metadata = pageMetadata('/', 'Jake Randall',
  'I research software companies at Sapphire Ventures. Outside work, I build apps, make games, and write essays.')

export default function Home() {
  return (
    <>
      <section className="intro" aria-labelledby="name">
        <div className="frame intro-text">
          <h1 id="name">Jake Randall</h1>
          <p>I research software companies at <a href={sapphire}>Sapphire Ventures</a>.{' '}
            <span>Outside work, I build apps, make games, and <Link href="/writing">write essays</Link>.</span>
          </p>
        </div>
        <img className="descent" width="2172" height="724" fetchPriority="high"
          src="/assets/descent.webp" alt="A skier in red descends a steep snowfield into a sea of clouds." />
      </section>

      <div className="frame">
        <section className="index" id="projects" aria-labelledby="project-heading">
          <h2 className="section-title" id="project-heading">Projects</h2>
          <ul>
            {projects.map(project => <li key={project.name}><Project project={project} /></li>)}
          </ul>
        </section>
        <section className="index" id="writing" aria-labelledby="writing-heading">
          <div className="section-head">
            <h2 className="section-title" id="writing-heading">Writing</h2>
            <a className="quiet-link" href={substack} target="_blank" rel="noopener noreferrer">
              Substack <External />
            </a>
          </div>
          <ul>{essays.map(essay => <li key={essay.url}><Essay essay={essay} /></li>)}</ul>
        </section>
      </div>
    </>
  )
}
