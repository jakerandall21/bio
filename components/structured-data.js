import { linkedIn, origin, sapphire, substack } from '../content/site'

const person = { '@type': 'Person', '@id': origin + '/#jake', name: 'Jake Randall', url: origin }

export function StructuredData({ essays }) {
  const schema = essays ? {
    '@type': 'CollectionPage', name: 'Writing by Jake Randall', url: origin + '/writing', author: person,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: essays.map((essay, i) => ({
        '@type': 'ListItem', position: i + 1, name: essay.title, url: essay.url,
      })),
    },
  } : {
    '@type': 'ProfilePage', url: origin, name: person.name,
    mainEntity: {
      ...person, sameAs: [linkedIn, sapphire, substack], jobTitle: 'Senior Associate',
      worksFor: { '@type': 'Organization', name: 'Sapphire Ventures' },
      image: origin + '/assets/headshot-960.webp',
    },
  }
  const json = JSON.stringify({ '@context': 'https://schema.org', ...schema }).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
