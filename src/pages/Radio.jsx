import './Radio.css'

function Radio({ setCurrentTrack, setIsPlaying, setPlaylist, setCurrentIndex }) {
  return (
    <div className="radio-page">
      <h1 className="page-title">Радио</h1>
      <p className="page-subtitle">Слушайте радиостанции</p>
    </div>
  )
}

export default Radio
