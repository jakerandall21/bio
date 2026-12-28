import projects from '../content/projects.json'
import { origin, pages } from '../content/site'

export default function sitemap() {
  return [
    ...pages.map(({ path }) => ({ url: origin + path })),
    ...projects.map(({ slug }) => ({ url: origin + '/projects/' + slug })),
  ]
}
