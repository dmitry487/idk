import { Link, useLocation } from 'react-router-dom'
import './Sidebar.css'

function Sidebar() {
  const location = useLocation()

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <Link to="/" className="logo-link">
          <div className="logo">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor"/>
              <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2"/>
              <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2"/>
            </svg>
            <span className="logo-text">Яндекс Музыка</span>
          </div>
        </Link>
      </div>
      
      <nav className="sidebar-nav">
        <Link
          to="/search"
          className={`nav-item ${location.pathname === '/search' ? 'active' : ''}`}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" stroke="currentColor" strokeWidth="2"/>
            <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <span>Поиск</span>
        </Link>
        
        <Link
          to="/"
          className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M3 9L12 2L21 9V20C21 20.5304 20.7893 21.0391 20.4142 21.4142C20.0391 21.7893 19.5304 22 19 22H5C4.46957 22 3.96086 21.7893 3.58579 21.4142C3.21071 21.0391 3 20.5304 3 20V9Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M9 22V12H15V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          <span>Главная</span>
        </Link>
      </nav>

      <div className="sidebar-section">
        <div className="section-header">
          <h3>Моя библиотека</h3>
        </div>
        <nav className="library-nav">
          <Link to="/library" className={`library-item ${location.pathname === '/library' ? 'active' : ''}`}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M4 6H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M4 12H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M4 18H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
            <span>Моя музыка</span>
          </Link>
        </nav>
      </div>

      <div className="sidebar-playlists">
        <div className="playlists-header">
          <h3>Плейлисты</h3>
          <button className="add-playlist-btn" title="Создать плейлист">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
        <div className="playlists-list">
          <Link to="/playlist/1" className="playlist-item">
            <span>Мой плейлист #1</span>
          </Link>
          <Link to="/playlist/2" className="playlist-item">
            <span>Избранное</span>
          </Link>
          <Link to="/playlist/3" className="playlist-item">
            <span>Для тренировки</span>
          </Link>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
