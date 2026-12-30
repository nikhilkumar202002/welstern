/**
 * Hides the preloader whose markup and styles live in index.html, so it can
 * paint before this script has downloaded.
 */
const MIN_VISIBLE = 1100 // long enough to read as intentional, not a flicker
const MAX_VISIBLE = 4000 // never hold visitors back on a slow connection
const FADE = 600 // keep in step with the transition in index.html

/** Resolves once every image currently on screen (e.g. the hero photo) has loaded or failed. */
function visibleImages() {
  const pending = [...document.querySelectorAll<HTMLImageElement>('#root img')].filter((img) => {
    const r = img.getBoundingClientRect()
    return !img.complete && r.width > 0 && r.top < window.innerHeight && r.bottom > 0
  })
  return Promise.all(pending.map((img) => new Promise<void>((resolve) => {
    img.addEventListener('load', () => resolve(), { once: true })
    img.addEventListener('error', () => resolve(), { once: true })
  })))
}

export function hidePreloader() {
  const el = document.getElementById('preloader')
  if (!el) return

  const loaded = new Promise<void>((resolve) => {
    if (document.readyState === 'complete') resolve()
    else window.addEventListener('load', () => resolve(), { once: true })
  })
  // performance.now() counts from the start of navigation, when the preloader first appears
  const until = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, Math.max(0, ms - performance.now())))

  Promise.race([Promise.all([loaded, until(MIN_VISIBLE)]).then(visibleImages), until(MAX_VISIBLE)]).then(() => {
    el.classList.add('is-done')
    setTimeout(() => el.remove(), FADE)
  })
}
