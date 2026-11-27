import { useEffect, useRef } from 'react'

type IntroProps = { leaving: boolean; reveal: () => void; finish: () => void }

export default function Intro({ leaving, reveal, finish }: IntroProps) {
  const number = useRef<HTMLSpanElement>(null)
  const progress = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (leaving) {
      const timer = window.setTimeout(finish, 1350)
      return () => window.clearTimeout(timer)
    }

    let frame: number
    let ready = false
    document.fonts.ready.then(() => { ready = true })
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    preference.addEventListener('change', reveal)
    const started = performance.now()

    function tick(now: number) {
      const elapsed = now - started
      const fraction = Math.min(1, elapsed / 1380)
      const value = ready || elapsed > 1950
        ? 1 - (1 - fraction) ** 2.7
        : Math.min(0.96, 1 - (1 - fraction) ** 2.7)
      if (number.current) number.current.textContent = Math.floor(value * 100).toString().padStart(3, '0')
      if (progress.current) progress.current.style.transform = `scaleX(${value})`
      if (elapsed > 1510 && value === 1) reveal()
      else frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(frame)
      preference.removeEventListener('change', reveal)
    }
  }, [leaving, reveal, finish])

  return (
    <div className={`intro${leaving ? ' intro-leaving' : ''}`}>
      <div className="intro-brand" aria-hidden="true">
        <img src={`${import.meta.env.BASE_URL}ak-mark.svg`} width="70" height="41" alt="" />
        <span>AK Enterprises</span>
      </div>
      <button className="intro-skip" type="button" onClick={() => {
        reveal()
        requestAnimationFrame(() => document.getElementById('main-content')?.focus({ preventScroll: true }))
      }} tabIndex={leaving ? -1 : 0}>Skip intro <span aria-hidden="true">↗</span></button>
      <div className="intro-count" aria-hidden="true"><span ref={number}>000</span><small>%</small></div>
      <div className="intro-line" ref={progress} aria-hidden="true" />
    </div>
  )
}
