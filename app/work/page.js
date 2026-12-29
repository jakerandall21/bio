import { jobs, earlier, civic, clients } from '../../content/experience.json'
import { External } from '../../components/marks'
import { pageMetadata } from '../metadata'

export const metadata = pageMetadata('/work', 'Work',
  'Investment research at Sapphire Ventures, past work in private equity and consulting, and civic projects in Austin.')

export default function Work() {
  return (
    <div className="frame interior">
      <div className="work-lead">
        <div>
          <h1>Work</h1>
          <p className="deck">I’m a senior associate at Sapphire Ventures in Austin, Texas. I study enterprise software, AI, and the power demands of data centers. I also help manage the firm’s public equity portfolio.</p>
          <p className="deck">Before Sapphire, I worked in private equity and strategy consulting. I studied business and economics at UNC Chapel Hill.</p>
        </div>
        <img className="portrait" src="/assets/headshot-400.webp" loading="lazy" alt="Jake Randall" width="960" height="1200" />
      </div>
      <section aria-labelledby="jobs">
        <h2 id="jobs" className="section-title">Experience</h2>
        {/* A direct fragment link lets the browser open its disclosure before React loads. */}
        {jobs.map(job => (
          <details key={job.name} className="job" suppressHydrationWarning>
            <summary>
              <span className="job-title">{job.name}</span>
              <span className="role">{job.role}</span>
              <span className="dates">{job.dates}</span>
              <span className="plus" aria-hidden="true"/>
            </summary>
            <div className="job-copy" id={job.id}>
              <p>{job.description}</p>
              <ul>
                {job.examples.map(example => (
                  <li key={example.title}><h3>{example.title}</h3><p>{example.description}</p></li>
                ))}
              </ul>
            </div>
          </details>
        ))}
        <details className="job">
          <summary>
            <span className="job-title">Earlier roles</span>
            <span className="role">Finance and venture capital internships</span>
            <span className="dates">2017 – 2019</span>
            <span className="plus" aria-hidden="true"/>
          </summary>
          <div className="job-copy">
            <ul>{earlier.map(item => (
              <li key={item.name}><h3>{item.name} · {item.role}, {item.year}</h3><p>{item.description}</p></li>
            ))}</ul>
          </div>
        </details>
        <details className="job">
          <summary>
            <span className="job-title">Selected clients</span>
            <span className="plus" aria-hidden="true"/>
          </summary>
          <div className="job-copy"><p>{clients.join(' · ')}</p></div>
        </details>
      </section>
      <section aria-labelledby="civic">
        <h2 className="section-title" id="civic">In Austin</h2>
        {civic.map(item => (
          <a className="story" href={item.url} key={item.name} target="_blank" rel="noopener noreferrer">
            <div>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </div>
            <External />
          </a>
        ))}
      </section>
    </div>
  )
}
