import Link from 'next/link'
import projects from '../content/projects.json'
import { getLibrary } from './library'
import { StructuredData } from '../components/structured-data'
import { sapphire } from '../content/site'
import { Project, Essay } from '../components/index-row'
import { Arrow } from '../components/marks'
import { pageMetadata } from './metadata'

export const metadata = pageMetadata('/', 'Jake Randall',
  'I research software companies at Sapphire Ventures. Outside work, I build apps, make games, and write essays.')

export default async function Home() {
  const { essays } = await getLibrary()
  return (
    <>
      <StructuredData />
      <section className="intro" aria-labelledby="name">
        <div className="frame intro-text">
          <h1 id="name">Jake Randall</h1>
          <p>I research software companies at <a href={sapphire}>Sapphire Ventures</a>.{' '}
            <span>Outside work, I build apps, make games, and <Link href="/writing">write essays</Link>.</span>
          </p>
        </div>
        <img className="descent" width="2172" height="724" fetchPriority="high"
          srcSet="/assets/descent-960.webp 960w, /assets/descent-1440.webp 1440w, /assets/descent-2172.webp 2172w"
          sizes="(max-width: 47rem) 720px, 100vw" src="/assets/descent.webp" alt="A skier in red descends a steep snowfield into a sea of clouds." />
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
            <h2 className="section-title" id="writing-heading">Recent writing</h2>
            <Link className="quiet-link" href="/writing">
              All essays <Arrow />
            </Link>
          </div>
          <ul>{essays.slice(0, 3).map(essay => <li key={essay.url}><Essay essay={essay} /></li>)}</ul>
        </section>
      </div>
    </>
  )
}
