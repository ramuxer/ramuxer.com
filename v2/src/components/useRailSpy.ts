import { useEffect } from 'react'

// Marks the rail link for the section being read (aria-current="location"), on any page with a .rail .toc.
// The section counts as current once its heading passes a line just below the sticky header.
export function useRailSpy(pathname: string) {
  useEffect(() => {
    const links = [...document.querySelectorAll<HTMLAnchorElement>('.rail .toc a[href^="#"]')]
    const targets = links
      .map((a) => ({ a, el: document.getElementById(decodeURIComponent(a.hash.slice(1))) }))
      .filter((t): t is { a: HTMLAnchorElement; el: HTMLElement } => !!t.el)
    if (!targets.length) return
    let frame = 0
    const update = () => {
      frame = 0
      const line = 140
      let current = targets[0]
      for (const t of targets) if (t.el.getBoundingClientRect().top <= line) current = t
      // at the very bottom, the last section is current even if its heading can't reach the line
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = targets[targets.length - 1]
      for (const t of targets) {
        if (t === current) t.a.setAttribute('aria-current', 'location')
        else t.a.removeAttribute('aria-current')
      }
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [pathname])
}
