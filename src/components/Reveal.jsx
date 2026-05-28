import { useSlideActive } from '../hooks/useSlideActive.js'
import styles from './Reveal.module.css'

/**
 * Wraps children with a slide-entry choreography. When the host slide becomes
 * active, children fade + slide up. Use `delay` (ms) to stagger siblings.
 *
 * Usage:
 *   <Reveal index={index} delay={120}><h2>Headline</h2></Reveal>
 *   <Reveal index={index} delay={240}><Card /></Reveal>
 */
export default function Reveal({
  index,
  delay = 0,
  duration = 600,
  from = 'up',
  className = '',
  as: Tag = 'div',
  children,
  ...rest
}) {
  const { isActive, activations } = useSlideActive(index)
  const dirClass = styles[`from_${from}`] || styles.from_up

  return (
    <Tag
      key={activations}
      className={`${styles.reveal} ${dirClass} ${isActive ? styles.in : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms`, transitionDuration: `${duration}ms` }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
