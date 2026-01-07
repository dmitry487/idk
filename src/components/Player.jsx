import { useState, useEffect, useRef } from 'react'
import './Player.css'

function Player({ currentTrack, isPlaying, setIsPlaying, playlist, currentIndex, setCurrentIndex, setCurrentTrack }) {
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(100)
  const [isShuffled, setIsShuffled] = useState(false)
  const [repeatMode, setRepeatMode] = useState(0)
  const [showVolume, setShowVolume] = useState(false)
  const audioRef = useRef(null)

  useEffect(() => {
    if (audioRef.current && currentTrack) {
      if (isPlaying) {
        audioRef.current.play()
      } else {
        audioRef.current.pause()
      }
    }
  }, [isPlaying, currentTrack])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100
    }
  }, [volume])

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      setCurrentTime(audioRef.current.currentTime)
      setDuration(audioRef.current.duration)
    }
  }

  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const percentage = x / rect.width
    if (audioRef.current && duration) {
      audioRef.current.currentTime = percentage * duration
      setCurrentTime(percentage * duration)
    }
  }

  const formatTime = (seconds) => {
    if (!seconds || isNaN(seconds)) return '0:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  const handleNext = () => {
    if (playlist.length > 0) {
      if (isShuffled) {
        const randomIndex = Math.floor(Math.random() * playlist.length)
        setCurrentIndex(randomIndex)
        setCurrentTrack(playlist[randomIndex])
      } else {
        const nextIndex = (currentIndex + 1) % playlist.length
        setCurrentIndex(nextIndex)
        setCurrentTrack(playlist[nextIndex])
      }
    }
  }

  const handlePrevious = () => {
    if (playlist.length > 0) {
      if (isShuffled) {
        const randomIndex = Math.floor(Math.random() * playlist.length)
        setCurrentIndex(randomIndex)
        setCurrentTrack(playlist[randomIndex])
      } else {
        const prevIndex = currentIndex === 0 ? playlist.length - 1 : currentIndex - 1
        setCurrentIndex(prevIndex)
        setCurrentTrack(playlist[prevIndex])
      }
    }
  }

  const handleEnded = () => {
    if (repeatMode === 2) {
      if (audioRef.current) {
        audioRef.current.currentTime = 0
        audioRef.current.play()
      }
    } else if (repeatMode === 1 || currentIndex < playlist.length - 1) {
      handleNext()
    } else {
      setIsPlaying(false)
    }
  }

  if (!currentTrack) return null

  return (
    <div className="player">
      <div className="player-content">
        <div className="player-left">
          {currentTrack.image && (
            <img src={currentTrack.image} alt={currentTrack.title} className="player-track-image" />
          )}
          <div className="player-track-info">
            <div className="player-track-title">{currentTrack.title}</div>
            <div className="player-track-artist">{currentTrack.artist}</div>
          </div>
          <button className="player-like-btn" title="Нравится">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.27 2 8.5C2 5.41 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.08C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.41 22 8.5C22 12.27 18.6 15.36 13.45 20.03L12 21.35Z" stroke="currentColor" strokeWidth="2" fill="none"/>
            </svg>
          </button>
        </div>

        <div className="player-center">
          <div className="player-controls">
            <button 
              className={`control-btn ${isShuffled ? 'active' : ''}`}
              onClick={() => setIsShuffled(!isShuffled)}
              title="Перемешать"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M16 3H21V8M20 3L15 8M4 20H9V15M4 20L9 15M21 16V21H16M21 16L16 21M9 4V9H4M9 4L4 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
            <button className="control-btn" onClick={handlePrevious} title="Предыдущий">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M6 6L18 12L6 18V6Z" fill="currentColor"/>
                <path d="M6 6V18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
            <button 
              className="control-btn play-pause"
              onClick={() => setIsPlaying(!isPlaying)}
              title={isPlaying ? 'Пауза' : 'Воспроизвести'}
            >
              {isPlaying ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <rect x="6" y="4" width="4" height="16" fill="currentColor"/>
                  <rect x="14" y="4" width="4" height="16" fill="currentColor"/>
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M8 5V19L19 12L8 5Z" fill="currentColor"/>
                </svg>
              )}
            </button>
            <button className="control-btn" onClick={handleNext} title="Следующий">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M6 6L18 12L6 18V6Z" fill="currentColor"/>
                <path d="M18 6V18" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </button>
            <button 
              className={`control-btn ${repeatMode > 0 ? 'active' : ''}`}
              onClick={() => setRepeatMode((repeatMode + 1) % 3)}
              title={repeatMode === 0 ? 'Повтор выкл' : repeatMode === 1 ? 'Повтор плейлиста' : 'Повтор трека'}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M17 1L21 5L17 9M3 11V13C3 17.4183 6.58172 21 11 21H13M7 23L3 19L7 15M21 13V11C21 6.58172 17.4183 3 13 3H11" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                {repeatMode === 2 && <circle cx="12" cy="12" r="3" fill="currentColor"/>}
              </svg>
            </button>
          </div>
          <div className="player-progress-container" onClick={handleSeek}>
            <div className="player-time">
              <span>{formatTime(currentTime)}</span>
            </div>
            <div className="player-progress-bar">
              <div 
                className="player-progress-fill" 
                style={{ width: `${duration ? (currentTime / duration) * 100 : 0}%` }}
              ></div>
            </div>
            <div className="player-time">
              <span>{formatTime(duration)}</span>
            </div>
          </div>
        </div>

        <div className="player-right">
          <button 
            className="control-btn"
            onClick={() => setShowVolume(!showVolume)}
            title="Настройки звука"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M3 9V15H7L12 20V4L7 9H3Z" fill="currentColor"/>
              <path d="M16.5 12C16.5 10.23 15.5 8.71 14 7.97V16.03C15.5 15.29 16.5 13.77 16.5 12Z" fill="currentColor"/>
              <path d="M14 3.23V5.29C16.89 6.15 19 8.83 19 12C19 15.17 16.89 17.85 14 18.71V20.77C18.01 19.86 21 16.28 21 12C21 7.72 18.01 4.14 14 3.23Z" fill="currentColor"/>
            </svg>
          </button>
          {showVolume && (
            <div className="volume-control">
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={volume}
                onChange={(e) => setVolume(e.target.value)}
                className="volume-slider"
              />
            </div>
          )}
        </div>
      </div>

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onLoadedMetadata={handleTimeUpdate}
        onEnded={handleEnded}
      />
    </div>
  )
}

export default Player
