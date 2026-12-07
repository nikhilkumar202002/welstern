import { useEffect } from 'react'

/** Sets the document title and meta description per route. */
export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title === 'Home' ? 'Weltstern Dental · Exceptional Care. Timeless Smiles.' : `${title} · Weltstern Dental`
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
      document.querySelector('meta[property="og:description"]')?.setAttribute('content', description)
    }
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', document.title)
  }, [title, description])
}
