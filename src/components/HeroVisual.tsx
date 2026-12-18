import { useEffect, useRef, useState } from 'react'

const POSTER = '/img/studio-cherry.webp'
const FILM = '/video/the-now-exploded-frame.mp4'
const FRAME_SHEET = '/img/studio-exploded-frames.webp'
const WIDTH = 384
const HEIGHT = 216
const COLUMNS = 5
const FRAME_COUNT = 30
const clamp = (x: number) => Math.min(1, Math.max(0, x))

export default function HeroVisual() {
  const frame = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [scrollReady, setScrollReady] = useState(false)
  const [hasPlayed, setHasPlayed] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [ended, setEnded] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const card = frame.current
    const surface = canvas.current
    const network = navigator as Navigator & { connection?: { saveData?: boolean } }
    if (!card || !surface || typeof IntersectionObserver === 'undefined' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      network.connection?.saveData) return
    const context = surface.getContext('2d', { alpha: false })
    if (!context) return

    let sheet: HTMLImageElement | null = null
    let raf = 0
    let last = -1
    let visible = false
    let loaded = false
    let disposed = false

    const draw = () => {
      raf = 0
      if (!visible || !loaded || !sheet) return
      const rect = card.getBoundingClientRect()
      const viewport = document.documentElement.clientHeight
      const start = Math.max(0, rect.top + window.scrollY - viewport * .84)
      const travel = Math.min(320, Math.max(160, viewport * .33))
      const progress = clamp((window.scrollY - start) / travel)
      const index = Math.round(progress * (FRAME_COUNT - 1))
      if (index === last) return
      context.drawImage(sheet, (index % COLUMNS) * WIDTH, Math.floor(index / COLUMNS) * HEIGHT,
        WIDTH, HEIGHT, 0, 0, WIDTH, HEIGHT)
      surface.dataset.frame = String(index)
      last = index
    }
    const requestDraw = () => {
      if (loaded && visible && !raf) raf = requestAnimationFrame(draw)
    }
    const watcher = new IntersectionObserver(([entry]) => {
      visible = !!entry?.isIntersecting
      if (!visible) return
      if (sheet) { requestDraw(); return }
      sheet = new Image()
      sheet.decoding = 'async'
      sheet.onload = () => {
        if (disposed) return
        loaded = true
        if (visible) draw()
        setScrollReady(true)
      }
      sheet.src = FRAME_SHEET
    }, { rootMargin: '100px 0px' })
    watcher.observe(card)
    window.addEventListener('scroll', requestDraw, { passive: true })
    window.addEventListener('resize', requestDraw)
    return () => {
      disposed = true
      watcher.disconnect()
      window.removeEventListener('scroll', requestDraw)
      window.removeEventListener('resize', requestDraw)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  async function toggleFilm() {
    const clip = video.current
    if (!clip) return
    if (!clip.paused) {
      clip.pause()
      return
    }
    setFailed(false)
    if (!clip.getAttribute('src') || clip.error) {
      clip.src = FILM
      clip.load()
    }
    if (clip.ended) clip.currentTime = 0
    try {
      await clip.play()
    } catch {
      setPlaying(false)
      setFailed(true)
    }
  }

  return (
    <figure className="hero__visual hero__media" data-reveal data-d="2">
      <div ref={frame} className="hero__frame hero__frame--video studio-moment">
        <img className="hero__video" src={POSTER}
          alt="Cherries suspended around a frame of red light" fetchPriority="high" />
        <canvas ref={canvas} width={WIDTH} height={HEIGHT} aria-hidden="true"
          className={'studio-hero-film studio-scroll-frame' + (scrollReady && (!hasPlayed || ended || failed) ? ' is-visible' : '')} />
        <video id="studio-hero-film" aria-label="Exploded view of the cherry frame"
          className={'studio-hero-film' + (hasPlayed && !ended && !failed ? ' is-visible' : '')}
          ref={video} muted playsInline preload="none"
          onPlaying={() => { setHasPlayed(true); setPlaying(true); setEnded(false) }}
          onPause={() => setPlaying(false)}
          onEnded={() => { setPlaying(false); setEnded(true) }}
          onError={() => { setPlaying(false); setFailed(true) }} />
      </div>
      <figcaption className="studio-film-caption">
        <button type="button" className="studio-sound__button"
          aria-controls="studio-hero-film" onClick={toggleFilm}>
          <span aria-hidden="true">{playing ? 'Ⅱ' : '▶'}</span>
          {playing ? 'Pause film' : ended ? 'Replay film' : failed ? 'Retry film' : 'Play the exploded view'}
        </button>
        <span className="studio-film-caption__note" role={failed ? 'status' : undefined}>
          {failed ? 'Couldn’t play the film. Try again.' : scrollReady ? 'Scroll to pull the frame apart' : 'Studio ident • silent'}
        </span>
      </figcaption>
    </figure>
  )
}
