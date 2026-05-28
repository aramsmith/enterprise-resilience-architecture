import { useSlides } from '@deckio/deck-engine'
import { useEffect, useRef, useState } from 'react'

/**
 * Returns true when the slide with this index is the currently active one.
 * Also returns an `activations` counter that increments each time the slide
 * becomes active — useful as a React `key` to force-remount and replay CSS
 * animations on re-entry.
 */
export function useSlideActive(index) {
  const { current } = useSlides()
  const isActive = current === index
  const [activations, setActivations] = useState(isActive ? 1 : 0)
  const prev = useRef(isActive)

  useEffect(() => {
    if (isActive && !prev.current) {
      setActivations((n) => n + 1)
    }
    prev.current = isActive
  }, [isActive])

  return { isActive, activations }
}
