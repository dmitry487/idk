import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState } from 'react'
import Home from './pages/Home'
import Search from './pages/Search'
import Library from './pages/Library'
import Playlist from './pages/Playlist'
import Radio from './pages/Radio'
import Sidebar from './components/Sidebar'
import Player from './components/Player'
import './App.css'

function App() {
  const [currentTrack, setCurrentTrack] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [playlist, setPlaylist] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)

  return (
    <Router>
      <div className="app">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home setCurrentTrack={setCurrentTrack} setIsPlaying={setIsPlaying} setPlaylist={setPlaylist} setCurrentIndex={setCurrentIndex} />} />
            <Route path="/search" element={<Search setCurrentTrack={setCurrentTrack} setIsPlaying={setIsPlaying} setPlaylist={setPlaylist} setCurrentIndex={setCurrentIndex} />} />
            <Route path="/library" element={<Library setCurrentTrack={setCurrentTrack} setIsPlaying={setIsPlaying} setPlaylist={setPlaylist} setCurrentIndex={setCurrentIndex} />} />
            <Route path="/playlist/:id" element={<Playlist setCurrentTrack={setCurrentTrack} setIsPlaying={setIsPlaying} setPlaylist={setPlaylist} setCurrentIndex={setCurrentIndex} />} />
            <Route path="/radio" element={<Radio setCurrentTrack={setCurrentTrack} setIsPlaying={setIsPlaying} setPlaylist={setPlaylist} setCurrentIndex={setCurrentIndex} />} />
          </Routes>
        </main>
        <Player 
          currentTrack={currentTrack}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          playlist={playlist}
          currentIndex={currentIndex}
          setCurrentIndex={setCurrentIndex}
          setCurrentTrack={setCurrentTrack}
        />
      </div>
    </Router>
  )
}

export default App
