import { useLayoutEffect, useRef, type ReactNode } from 'react'

/**
 * Keeps a single line of text inside its parent by shrinking the font only when
 * it would overflow – so long names never break the composition, and short
 * names render at the designed size.
 */
export function FitText({ children, className, min = 0.55 }: { children: ReactNode; className?: string; min?: number }) {
  const ref = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const el = ref.current
    const parent = el?.parentElement
    if (!el || !parent) return
    const fit = () => {
      el.style.fontSize = ''
      const cs = getComputedStyle(parent)
      const avail = parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight)
      const need = el.scrollWidth
      if (need > avail && avail > 0) el.style.fontSize = `${Math.max(min, (avail / need) * 0.98)}em`
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(parent)
    document.fonts?.ready.then(fit)
    // Web fonts can arrive after `ready` has resolved; measure again when they do.
    document.fonts?.addEventListener('loadingdone', fit)
    return () => {
      ro.disconnect()
      document.fonts?.removeEventListener('loadingdone', fit)
    }
  }, [children, min])

  return (
    <span ref={ref} className={className} style={{ display: 'block', whiteSpace: 'nowrap', width: 'max-content', margin: '0 auto' }}>
      {children}
    </span>
  )
}
