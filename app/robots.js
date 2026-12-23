import { origin } from '../content/site'

export default function robots() {
  return { rules: { userAgent: '*', allow: '/' }, sitemap: origin + '/sitemap.xml' }
}
