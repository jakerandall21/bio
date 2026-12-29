import { Header } from '../components/header'
import { Share } from '../components/share'
import { calendar, email, linkedIn, origin } from '../content/site'
import { getLibrary } from './library'
import './style.css'

export const revalidate = 3600

export const metadata = {
  metadataBase: new URL(origin),
  title: 'Jake Randall',
  authors: [{ name: 'Jake Randall', url: origin }],
}

export default async function Layout({ children }) {
  const { essays } = await getLibrary()
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <link rel="alternate" type="application/rss+xml" title="Convergence by Jake Randall" href="https://jakerandall.substack.com/feed" />
        <link rel="preload" href="/assets/inter.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <a href="#main-content" className="skip">Skip to content</a>
        <div className="site" id="top">
          <Header essays={essays} />
          <main id="main-content">{children}</main>
          <footer className="frame">
            <a className="email" href={'mailto:' + email}>{email}</a>
            <div>
              <a href={linkedIn}>LinkedIn</a>
              <a href={calendar}>Book a meeting</a>
            </div>
            <Share />
          </footer>
        </div>
      </body>
    </html>
  )
}
