import { useState } from 'react'
import './Home.css'

function Home({ setCurrentTrack, setIsPlaying, setPlaylist, setCurrentIndex }) {
  const [myWavePlaying, setMyWavePlaying] = useState(false)

  const featuredPlaylists = [
    { id: 1, title: 'Топ недели', image: 'https://via.placeholder.com/300x300/FC3F1D/ffffff?text=Топ+недели', tracks: 50 },
    { id: 2, title: 'Новинки', image: 'https://via.placeholder.com/300x300/FC3F1D/ffffff?text=Новинки', tracks: 30 },
    { id: 3, title: 'Поп-хиты', image: 'https://via.placeholder.com/300x300/FC3F1D/ffffff?text=Поп-хиты', tracks: 40 },
    { id: 4, title: 'Рок', image: 'https://via.placeholder.com/300x300/FC3F1D/ffffff?text=Рок', tracks: 35 },
    { id: 5, title: 'Хип-хоп', image: 'https://via.placeholder.com/300x300/FC3F1D/ffffff?text=Хип-хоп', tracks: 45 },
    { id: 6, title: 'Электроника', image: 'https://via.placeholder.com/300x300/FC3F1D/ffffff?text=Электроника', tracks: 38 }
  ]

  const recentTracks = [
    { id: 1, title: 'Трек 1', artist: 'Исполнитель 1', image: 'https://via.placeholder.com/200x200/FC3F1D/ffffff?text=Track', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3', duration: '3:45' },
    { id: 2, title: 'Трек 2', artist: 'Исполнитель 2', image: 'https://via.placeholder.com/200x200/FC3F1D/ffffff?text=Track', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3', duration: '4:12' },
    { id: 3, title: 'Трек 3', artist: 'Исполнитель 3', image: 'https://via.placeholder.com/200x200/FC3F1D/ffffff?text=Track', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3', duration: '3:28' },
    { id: 4, title: 'Трек 4', artist: 'Исполнитель 4', image: 'https://via.placeholder.com/200x200/FC3F1D/ffffff?text=Track', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3', duration: '4:05' },
    { id: 5, title: 'Трек 5', artist: 'Исполнитель 5', image: 'https://via.placeholder.com/200x200/FC3F1D/ffffff?text=Track', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3', duration: '3:52' }
  ]

  const handlePlayTrack = (track, index) => {
    setCurrentTrack(track)
    setIsPlaying(true)
    setPlaylist(recentTracks)
    setCurrentIndex(index)
  }

  const handlePlayMyWave = () => {
    setMyWavePlaying(!myWavePlaying)
    if (!myWavePlaying && recentTracks.length > 0) {
      setCurrentTrack(recentTracks[0])
      setIsPlaying(true)
      setPlaylist(recentTracks)
      setCurrentIndex(0)
    } else {
      setIsPlaying(false)
    }
  }

  return (
    <div className="home-page">
      <div className="home-header">
        <button 
          className={`my-wave-button ${myWavePlaying ? 'playing' : ''}`}
          onClick={handlePlayMyWave}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M8 5V19L19 12L8 5Z" fill="currentColor"/>
          </svg>
          <span>Моя волна</span>
        </button>
      </div>

      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Популярные плейлисты</h2>
        </div>
        <div className="playlists-grid">
          {featuredPlaylists.map((playlist) => (
            <div key={playlist.id} className="playlist-card">
              <div className="playlist-image-wrapper">
                <img src={playlist.image} alt={playlist.title} className="playlist-image" />
                <div className="playlist-overlay">
                  <button className="play-button-large">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                      <path d="M8 5V19L19 12L8 5Z" fill="currentColor"/>
                    </svg>
                  </button>
                </div>
              </div>
              <div className="playlist-info">
                <h3 className="playlist-title">{playlist.title}</h3>
                <p className="playlist-tracks">{playlist.tracks} треков</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2 className="section-title">Недавно проигранное</h2>
        </div>
        <div className="tracks-list">
          {recentTracks.map((track, index) => (
            <div key={track.id} className="track-item" onClick={() => handlePlayTrack(track, index)}>
              <div className="track-number">{index + 1}</div>
              <img src={track.image} alt={track.title} className="track-image" />
              <div className="track-info">
                <div className="track-title">{track.title}</div>
                <div className="track-artist">{track.artist}</div>
              </div>
              <div className="track-duration">{track.duration}</div>
              <button className="track-menu" onClick={(e) => e.stopPropagation()}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="12" cy="5" r="2" fill="currentColor"/>
                  <circle cx="12" cy="12" r="2" fill="currentColor"/>
                  <circle cx="12" cy="19" r="2" fill="currentColor"/>
                </svg>
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

export default Home
