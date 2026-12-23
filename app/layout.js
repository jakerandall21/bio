import { Header } from '../components/header'
import { calendar, email, linkedIn, origin } from '../content/site'
import './style.css'

const description = 'Jake Randall works on strategy and investment research at Sapphire Ventures in Austin, Texas. Explore his projects, professional experience and essays.'

export const metadata = {
  metadataBase: new URL(origin),
  title: { default: 'Jake Randall', template: '%s — Jake Randall' },
  description,
  openGraph: {
    type: 'website',
    title: 'Jake Randall',
    description,
    siteName: 'Jake Randall',
    images: [{ url: '/assets/descent.webp', width: 2172, height: 724,
      alt: 'A skier in red descending into the clouds' }],
  },
  twitter: { card: 'summary_large_image' },
}

export default function Layout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/assets/inter.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>
        <a href="#main-content" className="skip">Skip to content</a>
        <div className="site">
          <Header />
          <main id="main-content">{children}</main>
          <footer className="frame">
            <a className="email" href={'mailto:' + email}>{email}</a>
            <div>
              <a href={linkedIn}>LinkedIn</a>
              <a href={calendar}>Book a meeting</a>
            </div>
          </footer>
        </div>
      </body>
    </html>
  )
}
