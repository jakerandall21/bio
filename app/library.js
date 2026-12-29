import { cache } from 'react'
import { unstable_cache } from 'next/cache'
import saved from '../content/essays.json'
import { loadPublication, mergeEssays } from '../lib/publication.mjs'

// Persist only normalized public metadata. A failed refresh leaves the cache intact.
const publication = unstable_cache(() => loadPublication(), ['convergence-v1'], { revalidate: 3600 })

export const getLibrary = cache(async () => {
  try {
    const { source, posts } = await publication()
    return { source, essays: mergeEssays(saved, posts) }
  } catch {
    return { source: 'local', essays: saved }
  }
})
