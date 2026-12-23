import essays from '../../content/essays.json'
import { External } from '../../components/marks'

export const metadata = {
  title: 'Writing',
  description: 'Essays by Jake Randall on enterprise AI, infrastructure and public life.',
  alternates: { canonical: '/writing' },
}

export default function Writing() {
  return (
    <div className="interior writing">
      <h1>Writing</h1>
      <p className="deck">Essays on technology and public life.</p>
      <section aria-label="Published essays">
        {essays.map(essay => (
          <a className="story" key={essay.url} href={essay.url} target="_blank" rel="noopener noreferrer">
            <time>{essay.date}</time>
            <div>
              <h2>{essay.title}</h2>
              <p>{essay.summary}</p>
            </div>
            <External />
          </a>
        ))}
      </section>
    </div>
  )
}
