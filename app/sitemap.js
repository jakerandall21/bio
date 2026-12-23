import { origin, pages } from '../content/site'

export default function sitemap() {
  return pages.map(({ path }) => ({ url: origin + path }))
}
