import { useParams } from 'react-router-dom'
import './Playlist.css'

function Playlist({ setCurrentTrack, setIsPlaying, setPlaylist, setCurrentIndex }) {
  const { id } = useParams()
  
  const tracks = [
    { id: 1, title: 'Трек 1', artist: 'Исполнитель 1', image: 'https://via.placeholder.com/200x200/FC3F1D/ffffff?text=Track', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', duration: '3:45' },
    { id: 2, title: 'Трек 2', artist: 'Исполнитель 2', image: 'https://via.placeholder.com/200x200/FC3F1D/ffffff?text=Track', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', duration: '4:12' },
    { id: 3, title: 'Трек 3', artist: 'Исполнитель 3', image: 'https://via.placeholder.com/200x200/FC3F1D/ffffff?text=Track', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', duration: '3:28' },
    { id: 4, title: 'Трек 4', artist: 'Исполнитель 4', image: 'https://via.placeholder.com/200x200/FC3F1D/ffffff?text=Track', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', duration: '4:05' },
    { id: 5, title: 'Трек 5', artist: 'Исполнитель 5', image: 'https://via.placeholder.com/200x200/FC3F1D/ffffff?text=Track', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', duration: '3:52' }
  ]

  const handlePlayTrack = (track, index) => {
    setCurrentTrack(track)
    setIsPlaying(true)
    setPlaylist(tracks)
    setCurrentIndex(index)
  }

  const handlePlayAll = () => {
    if (tracks.length > 0) {
      setCurrentTrack(tracks[0])
      setIsPlaying(true)
      setPlaylist(tracks)
      setCurrentIndex(0)
    }
  }

  return (
    <div className="playlist-page">
      <div className="playlist-header">
        <div className="playlist-cover">
          <img src="https://via.placeholder.com/300x300/FC3F1D/ffffff?text=Playlist" alt="Playlist" />
        </div>
        <div className="playlist-info">
          <div className="playlist-type">Плейлист</div>
          <h1 className="playlist-title">Мой плейлист #{id}</h1>
          <p className="playlist-description">{tracks.length} треков</p>
          <div className="playlist-actions">
            <button className="btn-play" onClick={handlePlayAll}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M8 5V19L19 12L8 5Z" fill="currentColor"/>
              </svg>
              <span>Воспроизвести</span>
            </button>
            <button className="btn-secondary">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 21.35L10.55 20.03C5.4 15.36 2 12.27 2 8.5C2 5.41 4.42 3 7.5 3C9.24 3 10.91 3.81 12 5.08C13.09 3.81 14.76 3 16.5 3C19.58 3 22 5.41 22 8.5C22 12.27 18.6 15.36 13.45 20.03L12 21.35Z" stroke="currentColor" strokeWidth="2" fill="none"/>
              </svg>
            </button>
            <button className="btn-secondary">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="5" r="2" fill="currentColor"/>
                <circle cx="12" cy="12" r="2" fill="currentColor"/>
                <circle cx="12" cy="19" r="2" fill="currentColor"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      <div className="playlist-tracks">
        <div className="tracks-header">
          <div className="track-header-number">#</div>
          <div className="track-header-title">Название</div>
          <div className="track-header-duration">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
              <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
        </div>
        {tracks.map((track, index) => (
          <div key={track.id} className="track-row" onClick={() => handlePlayTrack(track, index)}>
            <div className="track-number">{index + 1}</div>
            <div className="track-info-row">
              <img src={track.image} alt={track.title} className="track-image-small" />
              <div>
                <div className="track-title">{track.title}</div>
                <div className="track-artist">{track.artist}</div>
              </div>
            </div>
            <div className="track-duration">{track.duration}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Playlist
