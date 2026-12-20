import { flushSync } from 'react-dom'
import { useEffect, useRef } from 'react'

const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')

// Only capture named elements during the interaction that needs them.
let active
let pendingFilter
export function transition(kind, update) {
  if (reduced.matches || !document.startViewTransition) {
    update()
    return
  }
  // Coalesce rapid filter taps before the browser captures the new state.
  if (kind === 'filter') {
    const pending = pendingFilter
    pendingFilter = update
    if (pending) return
  }
  active?.skipTransition()
  const root = document.documentElement
  root.dataset.motion = kind
  const animation = document.startViewTransition(() => {
    if (kind === 'filter') {
      update = pendingFilter
      pendingFilter = null
    }
    flushSync(update)
  })
  // Interrupting an in-flight animation rejects ready, but the update still runs.
  animation.ready.catch((error) => {
    if (error.name !== 'AbortError') console.error(error)
  })
  active = animation
  animation.finished.finally(() => {
    if (active === animation) {
      delete root.dataset.motion
      active = null
    }
  })
}

export function useGalleryControls(advance) {
  const start = useRef(null)
  return {
    onKeyDown(event) {
      if (event.altKey || event.metaKey || event.ctrlKey) return
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
        event.preventDefault()
        advance(event.key === 'ArrowLeft' ? -1 : 1)
      }
    },
    onTouchStart(event) {
      start.current = event.touches.length === 1 ? event.touches[0] : null
    },
    onTouchCancel() {
      start.current = null
    },
    onTouchEnd(event) {
      const first = start.current
      const last = event.changedTouches[0]
      start.current = null
      if (!first) return
      const dx = last.clientX - first.clientX
      if (
        Math.abs(dx) > 48 &&
        Math.abs(dx) > Math.abs(last.clientY - first.clientY) * 2
      ) {
        advance(dx < 0 ? 1 : -1)
      }
    },
  }
}

// Only reveal content initially below the fold. Never hide it while JS loads.
export function useReveals() {
  useEffect(() => {
    if (reduced.matches || !window.IntersectionObserver) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.remove('waiting')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px 40px' },
    )
    const sections = document.querySelectorAll(
      '.shopHead, .grid article, .visit > *',
    )
    for (const element of sections) {
      if (element.getBoundingClientRect().top >= innerHeight) {
        element.classList.add('waiting')
        observer.observe(element)
      }
    }
    return () => observer.disconnect()
  }, [])
}

export function flyToBag(button) {
  if (reduced.matches || !button.animate) return
  const picture = button.closest('article').querySelector('img')
  const bag = document.querySelector('.bag b').getBoundingClientRect()
  const from = button.getBoundingClientRect()
  const chip = picture.cloneNode()
  chip.removeAttribute('loading')
  chip.className = 'toBag'
  chip.style.left = from.left + from.width / 2 - 24 + 'px'
  chip.style.top = from.top + from.height / 2 - 24 + 'px'
  const dx = bag.left + bag.width / 2 - from.left - from.width / 2
  const dy = bag.top + bag.height / 2 - from.top - from.height / 2
  document.body.append(chip)
  const flight = chip.animate(
    [
      { transform: 'scale(.5)', opacity: 0 },
      {
        transform:
          'translate(' + dx * 0.15 + 'px,' + dy * 0.32 + 'px) scale(1)',
        opacity: 1,
        offset: 0.32,
      },
      {
        transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.32)',
        opacity: 0,
      },
    ],
    { duration: 510, easing: 'cubic-bezier(.36,0,.22,1)' },
  )
  flight.onfinish = flight.oncancel = () => chip.remove()
}
