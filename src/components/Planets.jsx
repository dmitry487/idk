import { useState, useEffect } from 'react'
import './Planets.css'

function Planets() {
  const [planets, setPlanets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [page, setPage] = useState(1)

  useEffect(() => {
    fetchPlanets(page)
  }, [page])

  const fetchPlanets = async (pageNum) => {
    try {
      setLoading(true)
      const response = await fetch(`https://swapi.py4e.com/api/planets/?page=${pageNum}`)
      if (!response.ok) throw new Error('Ошибка загрузки данных')
      const data = await response.json()
      setPlanets(data.results)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  if (loading && planets.length === 0) {
    return <div className="loading">Загрузка планет...</div>
  }

  if (error) {
    return <div className="error">Ошибка: {error}</div>
  }

  return (
    <div className="planets">
      <h2 className="section-title">Планеты</h2>
      <div className="cards-grid">
        {planets.map((planet, index) => (
          <div key={index} className="planet-card">
            <div className="card-header">
              <h3 className="card-title">{planet.name}</h3>
            </div>
            <div className="card-body">
              <div className="info-row">
                <span className="info-label">Период вращения:</span>
                <span className="info-value">{planet.rotation_period} часов</span>
              </div>
              <div className="info-row">
                <span className="info-label">Орбитальный период:</span>
                <span className="info-value">{planet.orbital_period} дней</span>
              </div>
              <div className="info-row">
                <span className="info-label">Диаметр:</span>
                <span className="info-value">{planet.diameter} км</span>
              </div>
              <div className="info-row">
                <span className="info-label">Климат:</span>
                <span className="info-value">{planet.climate}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Гравитация:</span>
                <span className="info-value">{planet.gravity}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Терраин:</span>
                <span className="info-value">{planet.terrain}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Поверхность воды:</span>
                <span className="info-value">{planet.surface_water}%</span>
              </div>
              <div className="info-row">
                <span className="info-label">Население:</span>
                <span className="info-value">
                  {planet.population !== 'unknown' 
                    ? parseInt(planet.population).toLocaleString('ru-RU')
                    : 'Неизвестно'}
                </span>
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

export default Planets

