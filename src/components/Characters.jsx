import { useState, useEffect } from 'react'
import './Characters.css'

function Characters() {
  const [characters, setCharacters] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)

  useEffect(() => {
    fetchCharacters(page)
  }, [page])

  const fetchCharacters = async (pageNum) => {
    try {
      setLoading(true)
      const response = await fetch(`https://swapi.py4e.com/api/people/?page=${pageNum}`)
      if (!response.ok) throw new Error('Ошибка загрузки данных')
      const data = await response.json()
      setCharacters(data.results)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading && characters.length === 0) {
    return <div className="loading">Загрузка персонажей...</div>
  }

  if (error) {
    return <div className="error">Ошибка: {error}</div>
  }

  return (
    <div className="characters">
      <h2 className="section-title">Персонажи</h2>
      <div className="cards-grid">
        {characters.map((character, index) => (
          <div key={index} className="character-card">
            <div className="card-header">
              <h3 className="card-title">{character.name}</h3>
            </div>
            <div className="card-body">
              <div className="info-row">
                <span className="info-label">Рост:</span>
                <span className="info-value">{character.height} см</span>
              </div>
              <div className="info-row">
                <span className="info-label">Вес:</span>
                <span className="info-value">{character.mass} кг</span>
              </div>
              <div className="info-row">
                <span className="info-label">Цвет волос:</span>
                <span className="info-value">{character.hair_color}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Цвет кожи:</span>
                <span className="info-value">{character.skin_color}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Цвет глаз:</span>
                <span className="info-value">{character.eye_color}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Год рождения:</span>
                <span className="info-value">{character.birth_year}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Пол:</span>
                <span className="info-value">{character.gender}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="pagination">
        <button 
          onClick={() => setPage(p => Math.max(1, p - 1))}
          disabled={page === 1}
          className="pagination-btn"
        >
          ← Назад
        </button>
        <span className="page-number">Страница {page}</span>
        <button 
          onClick={() => setPage(p => p + 1)}
          className="pagination-btn"
        >
          Вперёд →
        </button>
      </div>
    </div>
  )
}

export default Characters

