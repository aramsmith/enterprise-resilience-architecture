import { useEffect, useRef, useState } from 'react'
import { useSlideActive } from '../hooks/useSlideActive.js'

/**
 * Counts a number up from 0 to `to` when the host slide becomes active.
 * - Replays every time the slide is re-activated.
 * - Supports decimals via `decimals` prop.
 * - Wrap with prefix/suffix for things like "$" and "%".
 */
export default function Counter({
  to,
  from = 0,
  duration = 1500,
  delay = 0,
  decimals = 0,
  prefix = '',
  suffix = '',
  index,
  className,
  separator = ',',
}) {
  const { isActive, activations } = useSlideActive(index)
  const [value, setValue] = useState(from)
  const rafRef = useRef(null)

  useEffect(() => {
    if (!isActive) {
      setValue(from)
      return
    }
    let startTs = null
    let cancelled = false
    const startTimer = setTimeout(() => {
      const tick = (ts) => {
        if (cancelled) return
        if (startTs === null) startTs = ts
        const elapsed = ts - startTs
        const t = Math.min(1, elapsed / duration)
        // ease out cubic
        const eased = 1 - Math.pow(1 - t, 3)
        const next = from + (to - from) * eased
        setValue(next)
        if (t < 1) rafRef.current = requestAnimationFrame(tick)
      }
      rafRef.current = requestAnimationFrame(tick)
    }, delay)
    return () => {
      cancelled = true
      clearTimeout(startTimer)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [isActive, activations, to, from, duration, delay])

  const formatted = formatNumber(value, decimals, separator)
  return (
    <span className={className}>
      {prefix}{formatted}{suffix}
    </span>
  )
}

function formatNumber(value, decimals, separator) {
  const fixed = value.toFixed(decimals)
  const [intPart, decPart] = fixed.split('.')
  const withSep = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, separator)
  return decPart ? `${withSep}.${decPart}` : withSep
}
