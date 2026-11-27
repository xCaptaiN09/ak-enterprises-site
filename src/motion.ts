import { useEffect, type RefObject } from 'react'
import Lenis from 'lenis'

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value))
const ease = (value: number) => value * value * (3 - 2 * value)
const introStorageKey = 'ak-editorial-intro'

export function shouldPlayIntro() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || window.location.hash) return false
  try {
    return sessionStorage.getItem(introStorageKey) !== 'seen'
  } catch {
    return true
  }
}

export function rememberIntro() {
  try {
    sessionStorage.setItem(introStorageKey, 'seen')
  } catch { /* Private browsing can disable storage. */ }
}

function bendPath(phase: number, speed: number) {
  const lean = 0.056 + 0.022 * phase + 0.013 * speed
  const curl = 0.024 + 0.016 * Math.abs(phase) + 0.018 * Math.abs(speed)
  const top = (0.027 + lean).toFixed(4)
  const upper = (0.027 + lean * 0.37 - curl).toFixed(4)
  const lower = (0.027 - lean * 0.03 - curl * 0.42).toFixed(4)
  const rightTop = (0.917 + lean).toFixed(4)
  const rightUpper = (0.917 + lean * 0.37 - curl).toFixed(4)
  const rightLower = (0.917 - lean * 0.03 - curl * 0.42).toFixed(4)
  return `M${top},0 H${rightTop} C${rightUpper},.32 ${rightLower},.66 .917,1 H.027 C${lower},.66 ${upper},.32 ${top},0 Z`
}

export function useEditorialMotion(rootRef: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const desktop = window.matchMedia('(min-width: 760px) and (pointer: fine)')
    let dispose = () => {}

    function setup() {
      if (!root) return
      dispose()
      if (reduced.matches) return

      const lenis = desktop.matches ? new Lenis({ autoRaf: true, lerp: 0.108, anchors: true }) : undefined
      const plates = [...root.querySelectorAll<HTMLElement>('[data-plate]')].map((element) => ({
        element,
        path: element.querySelector('clipPath path'),
      }))
      const type = [...root.querySelectorAll<HTMLElement>('[data-type]')].map((element) => ({
        element,
        words: [...element.querySelectorAll<HTMLElement>('.word')],
      }))
      const tones = [...root.querySelectorAll<HTMLElement>('[data-paper]')]
      const fields = [...root.querySelectorAll<HTMLElement>('[data-field]')]
      const rise = [...root.querySelectorAll<HTMLElement>('[data-rise]')]
      let frame = 0
      let previous = window.scrollY
      let speed = 0

      const observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }
      }, { threshold: 0.08 })
      rise.forEach((element) => observer.observe(element))

      function paint() {
        if (!root) return
        frame = 0
        const height = window.innerHeight
        const scroll = window.scrollY
        const { scrollHeight, clientHeight } = document.documentElement
        const scrollRemaining = Math.max(0, scrollHeight - clientHeight - scroll)
        const delta = clamp((scroll - previous) / 24, -2.6, 2.6)
        speed += (delta - speed) * 0.20
        previous = scroll

        let paper = 0
        for (const element of tones) {
          const { top, bottom } = element.getBoundingClientRect()
          const enter = ease(clamp((height * 0.85 - top) / (height * 0.39)))
          const exit = ease(clamp((height * 0.85 - bottom) / (height * 0.39)))
          paper = Math.max(paper, enter * (1 - exit))
        }

        for (const { element, words } of type) {
          const { top, height: size } = element.getBoundingClientRect()
          const distance = height * 0.97 - top
          const revealDistance = height * 0.59 + Math.min(size * 0.3, height * 0.21)
          const availableDistance = Math.max(1, Math.min(revealDistance, distance + scrollRemaining))
          const progress = clamp(distance / availableDistance)
          for (const [index, word] of words.entries()) {
            const start = index * 0.70 / Math.max(1, words.length - 1)
            word.style.setProperty('--word', ease(clamp((progress - start) / 0.30)).toFixed(3))
          }
        }

        for (const { element, path } of plates) {
          const { top, bottom } = element.getBoundingClientRect()
          if (bottom < -height * 0.12 || top > height * 1.12) continue
          const phase = clamp(((top + bottom) / 2 - height * 0.53) / (height * 0.59), -1, 1)
          const movement = desktop.matches ? speed : speed * 0.35
          element.style.setProperty('--tilt', `${(phase * -9 + movement * -1.2).toFixed(2)}deg`)
          element.style.setProperty('--drift', `${(phase * -5 + movement * 0.40).toFixed(2)}%`)
          element.style.setProperty('--pass', ease(clamp((0.78 - phase) / 1.55)).toFixed(3))
          path?.setAttribute('d', bendPath(phase, movement))
        }

        for (const element of fields) {
          const { top, height: size } = element.getBoundingClientRect()
          const progress = clamp(-top / size, -1, 1)
          element.style.setProperty('--flow', `${(progress * 15).toFixed(2)}%`)
        }

        root.style.setProperty('--paper-mix', (paper * 100).toFixed(2) + '%')
        root.dataset.ink = paper > 0.48 ? 'dark' : 'light'
        if (Math.abs(speed) > 0.015) schedule()
      }

      function schedule() {
        if (!frame) frame = requestAnimationFrame(paint)
      }

      root.dataset.motion = 'on'
      paint()
      addEventListener('scroll', schedule, { passive: true })
      addEventListener('resize', schedule, { passive: true })
      const resize = new ResizeObserver(schedule)
      resize.observe(root)
      dispose = () => {
        lenis?.destroy()
        observer.disconnect()
        resize.disconnect()
        cancelAnimationFrame(frame)
        removeEventListener('scroll', schedule)
        removeEventListener('resize', schedule)
        delete root.dataset.motion
        delete root.dataset.ink
        root.style.removeProperty('--paper-mix')
        plates.forEach(({ element }) => {
          element.style.removeProperty('--tilt')
          element.style.removeProperty('--drift')
          element.style.removeProperty('--pass')
        })
      }
    }

    setup()
    reduced.addEventListener('change', setup)
    desktop.addEventListener('change', setup)
    return () => {
      dispose()
      reduced.removeEventListener('change', setup)
      desktop.removeEventListener('change', setup)
    }
  }, [rootRef])
}
