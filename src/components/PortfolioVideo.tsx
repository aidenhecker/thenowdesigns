import { useRef, useState } from 'react'

export default function PortfolioVideo({title, poster, file}: {title: string; poster: string; file: string}) {
  const video = useRef<HTMLVideoElement>(null)
  const [shown, setShown] = useState(false)
  const [error, setError] = useState(false)
  async function play() {
    const clip = video.current
    if (!clip) return
    if (!clip.getAttribute('src') || clip.error) clip.src = file
    setError(false)
    try { await clip.play() }
    catch { setError(true); setShown(false) }
  }
  return (
    <div className="work-card__media spec-media spec-media--video">
      <img src={poster} alt={title + ' campaign still'} loading="lazy" width={540} height={960} />
      <video ref={video} playsInline muted controls preload="none" aria-label={title + ' spec ad'}
        className={'spec-video' + (shown ? ' is-shown' : '')}
        onPlaying={() => setShown(true)}
        onError={() => { setError(true); setShown(false) }} />
      {!shown && <button className="spec-play" type="button" onClick={play} aria-label={(error ? 'Retry ' : 'Play ') + title + ' spec ad'}>
        <span aria-hidden="true">▶</span> {error ? 'Retry' : 'Play film'}
      </button>}
      {error && <span className="spec-player-error" role="status">Couldn’t play. The still is shown.</span>}
    </div>
  )
}
