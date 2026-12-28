import Link from 'next/link'
import { pageMetadata } from '../../../metadata'
import projects from '../../../../content/projects.json'
import { Arrow } from '../../../../components/marks'
import { NodeDemo } from './node-demo'
import './demo.css'

const node = projects.find(({ slug }) => slug === 'node')
export const metadata = {
  ...pageMetadata(node.url, 'Node demo',
    'Find a familiar face at a company and draft a note using a fictional network.', node),
  robots: { index: false },
}

export default function DemoPage() {
  return (
    <article className="frame demo-page">
      <Link href="/projects/node" className="demo-back"><Arrow back /> Back to Node</Link>
      <h1>Node demo</h1>
      <p className="deck">Pick a company to see who you know there. These people and companies are fictional. Nothing you write is sent or saved.</p>
      <NodeDemo />
    </article>
  )
}
