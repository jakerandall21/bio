'use client'

import { useState } from 'react'

// A self-contained example. No imports, profile lookups, or message delivery.
const sample = [
  { company: 'Juniper Bay', name: 'Ben Harris', role: 'Partnerships', topic: 'how your team chooses new partners' },
  { company: 'Field & Fig', name: 'James Morris', role: 'Business Development', topic: 'how you find new retail partners' },
  { company: 'Lakewell', name: 'David Monroe', role: 'Strategic Finance', topic: 'how you decide which clinics to open next' },
  { company: 'Pinewater', name: 'Nora Reed', role: 'Product Lead', topic: 'how customer feedback shapes your roadmap' },
  { company: 'Sierra Works', name: 'Layla Bose', role: 'Product Manager', topic: 'how your product team works with engineering' },
  { company: 'Tern Works', name: 'Alana Chen', role: 'Chief of Staff', topic: 'what a typical week looks like on your team' },
]

export function NodeDemo() {
  const [contact, setContact] = useState(sample[0])
  const [drafts, setDrafts] = useState({})
  const { company, name, role, topic } = contact
  const draft = drafts[company]
  const example = `Hey ${name.split(' ')[0]}, I’m looking into roles at ${company} and I’d love to hear about ${topic}. Do you have time for a quick call next week?`
  function updateDraft(note) {
    setDrafts({ ...drafts, [company]: note })
  }

  return (
    <div className="sample">
      <label htmlFor="company">Company</label>
      <select id="company" value={company}
        onChange={e => setContact(sample.find(c => c.company === e.target.value))}>
        {sample.map(c => <option key={c.company}>{c.company}</option>)}
      </select>
      <div aria-live="polite" aria-atomic="true">
        <div className="person" key={company}>
          <span aria-hidden="true">{name.split(' ').map(part => part[0]).join('')}</span>
          <div><h2>{name}</h2><p>{role} at {company}</p></div>
        </div>
        <p>You’re directly connected. Ask about {topic}.</p>
      </div>
      {draft === undefined ?
        <button className="launch" type="button" onClick={() => updateDraft(example)}>Draft a note</button> :
        <div className="note">
          <label htmlFor="draft">Your draft</label>
          <textarea id="draft" key={company} value={draft} autoFocus rows="5"
            onChange={e => updateDraft(e.target.value)} />
          <button type="button" onClick={() => updateDraft(undefined)}>Discard draft</button>
        </div>}
    </div>
  )
}
