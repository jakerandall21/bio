import { substack } from '../../content/site'
import { External } from '../../components/marks'
import { StructuredData } from '../../components/structured-data'
import { essayTitle } from '../../components/index-row'
import { pageMetadata } from '../metadata'
import { getLibrary } from '../library'

export const metadata = pageMetadata('/writing', 'Writing',
  'Essays from Convergence on technology, investing, and public life by Jake Randall.')

export default async function Writing() {
  const { essays, source } = await getLibrary()
  const debut = essays.find(essay => essay.title.startsWith('Convergence 1:'))
  const years = [...new Set(essays.map(essay => essay.date.slice(-4)))]
  return (
    <div className="frame interior writing" data-publication={source}>
      <StructuredData essays={essays} />
      <h1>Writing</h1>
      <p className="deck">I write about technology, investing, and public life on <a href={substack}>Convergence</a>.</p>
      {debut && (
        <a className="feature" href={debut.url} target="_blank" rel="noopener noreferrer">
          <div>
            <span>First essay <External /></span>
            <h2>Why I started Convergence</h2>
            <p>What do Michelangelo and a run club have to do with the future of AI?</p>
          </div>
          <img src="/assets/convergence.webp" loading="lazy" alt="" width="880" height="704" />
        </a>
      )}
      {years.map(year => (
        <section className="archive" key={year} aria-labelledby={'year-' + year}>
          <h2 className="section-title" id={'year-' + year}>{year}</h2>
          {essays.filter(essay => essay.date.endsWith(year)).map(essay => {
            const { headline, series } = essayTitle(essay.title)
            return (
              <a className="story" key={essay.url} href={essay.url} target="_blank" rel="noopener noreferrer">
                <time dateTime={new Date(essay.date).toISOString().slice(0, 10)}>
                  {essay.date.slice(0, -6)}<span className="sr">, {year}</span>
                </time>
                <div>
                  <h3>{headline}{series && <span>{series}</span>}</h3>
                  {essay.subtitle && <p>{essay.subtitle}</p>}
                </div>
                <External />
              </a>
            )
          })}
        </section>
      ))}
    </div>
  )
}
