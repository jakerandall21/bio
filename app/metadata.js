import { origin } from '../content/site'

// Fully specify each page. Messaging clients can read these tags without JavaScript.
export function pageMetadata(path, title, description, project) {
  const fullTitle = path === '/' ? title : title + ' — Jake Randall'
  const image = {
    url: new URL('/assets/share-' + (project?.slug || path.slice(1) || 'home') + '.jpg', origin).href,
    type: 'image/jpeg',
    width: 1200,
    height: 630,
    alt: project?.alt || fullTitle + ' · A skier in red carving downhill into clouds.',
  }
  const preview = { title: fullTitle, description, images: [image] }
  return {
    title: fullTitle,
    description,
    alternates: { canonical: path },
    openGraph: {
      ...preview, siteName: 'Jake Randall', type: 'website',
      url: new URL(path, origin).href, locale: 'en_US',
    },
    twitter: { ...preview, card: 'summary_large_image' },
  }
}
