import { useRef, useState } from 'react'

const POSTER = '/img/studio-cherry.webp'
const FILM = '/video/the-now-exploded-frame.mp4'

export default function HeroVisual() {
  const video = useRef<HTMLVideoElement>(null)
  const [hasPlayed, setHasPlayed] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [ended, setEnded] = useState(false)
  const [failed, setFailed] = useState(false)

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
      <div className="hero__frame hero__frame--video studio-moment">
        <img className="hero__video" src={POSTER}
          alt="Cherries suspended around a frame of red light" fetchPriority="high" />
        <video id="studio-hero-film" aria-label="Exploded view of the cherry frame"
          className={'studio-hero-film' + (hasPlayed && !failed ? ' is-visible' : '')}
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
          {failed ? 'Couldn’t load the film. The still is available above.' : 'Studio ident • silent'}
        </span>
      </figcaption>
    </figure>
  )
}
