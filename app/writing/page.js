import essays from '../../content/essays.json'
import { substack } from '../../content/site'
import { External } from '../../components/marks'
import { pageMetadata } from '../metadata'

export const metadata = pageMetadata('/writing', 'Writing',
  'Essays from Convergence on technology, investing, and public life by Jake Randall.')

export default function Writing() {
  return (
    <div className="frame interior writing">
      <h1>Writing</h1>
      <p className="deck">I write about technology, investing, and public life on <a href={substack}>Convergence</a>.</p>
      <section aria-label="Published essays">
        {essays.map(essay => (
          <a className="story" key={essay.url} href={essay.url} target="_blank" rel="noopener noreferrer">
            <time>{essay.date}</time>
            <div>
              <h2>{essay.title}</h2>
              <p>{essay.subtitle}</p>
            </div>
            <External />
          </a>
        ))}
      </section>
    </div>
  )
}
