import { useState } from 'react'
import './Search.css'

function Search({ setCurrentTrack, setIsPlaying, setPlaylist, setCurrentIndex }) {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="search-page">
      <div className="search-header">
        <div className="search-input-wrapper">
          <svg className="search-icon" width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M11 19C15.4183 19 19 15.4183 19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19Z" stroke="currentColor" strokeWidth="2"/>
            <path d="M21 21L16.65 16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
          <input
            type="text"
            placeholder="Что вы хотите послушать?"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {!searchQuery && (
        <div className="search-suggestions">
          <h2 className="section-title">Популярные запросы</h2>
          <div className="suggestions-grid">
            {['Поп', 'Рок', 'Хип-хоп', 'Электроника', 'Джаз', 'Классика', 'Метал', 'Инди'].map((genre) => (
              <button
                key={genre}
                className="suggestion-chip"
                onClick={() => setSearchQuery(genre)}
              >
                {genre}
              </button>
            ))}
          </div>
        </div>
      )}

      {searchQuery && (
        <div className="search-results">
          <h2 className="section-title">Результаты поиска: "{searchQuery}"</h2>
        </div>
      )}
    </div>
  )
}

export default Search
