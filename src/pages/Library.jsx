import './Library.css'

function Library({ setCurrentTrack, setIsPlaying, setPlaylist, setCurrentIndex }) {
  return (
    <div className="library-page">
      <h1 className="page-title">Моя музыка</h1>
      <p className="page-subtitle">Ваши треки, альбомы и плейлисты</p>
    </div>
  )
}

export default Library
