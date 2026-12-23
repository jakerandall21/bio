import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="frame interior">
      <h1>Page not found</h1>
      <p className="deck"><Link className="text-link" href="/">See Jake’s projects</Link></p>
    </div>
  )
}
