import { useEffect, useRef, useState } from 'react'

export default function StudioSound() {
  const track = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    const audio = track.current
    const pauseWhenHidden = () => { if (document.hidden) audio?.pause() }
    document.addEventListener('visibilitychange', pauseWhenHidden)
    return () => {
      document.removeEventListener('visibilitychange', pauseWhenHidden)
      audio?.pause()
    }
  }, [])

  async function toggle() {
    const audio = track.current
    if (!audio) return
    if (!audio.paused) {
      audio.pause()
      return
    }
    setFailed(false)
    try {
      await audio.play()
    } catch {
      setPlaying(false)
      setFailed(true)
    }
  }

  return (
    <div className="studio-sound">
      <audio ref={track} src="/audio/the-now-loop.mp3" preload="none" loop
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button className="studio-sound__button" type="button" aria-label="Background music"
        aria-pressed={playing} onClick={toggle}>
        <span className={'studio-sound__indicator' + (playing ? ' is-playing' : '')} aria-hidden="true">
          <i /><i /><i />
        </span>
        Sound: {playing ? 'on' : 'off'}
      </button>
      {failed && <span role="status">Sound couldn’t start. Try again.</span>}
    </div>
  )
}
