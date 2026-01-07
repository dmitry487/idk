import { useState, useEffect } from 'react'
import '../components/Planets.css'

function Planets() {
  const [allPlanets, setAllPlanets] = useState([])
  const [planets, setPlanets] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchAllPlanets()
  }, [])

  useEffect(() => {
    filterPlanets()
  }, [searchTerm, allPlanets])

  const fetchAllPlanets = async () => {
    try {
      const allPls = []
      let page = 1
      let hasMore = true

      while (hasMore) {
        const response = await fetch(`https://swapi.py4e.com/api/planets/?page=${page}`)
        if (!response.ok) throw new Error('Ошибка загрузки данных')
        const data = await response.json()
        allPls.push(...data.results)
        hasMore = data.next !== null
        page++
      }

      setAllPlanets(allPls)
      setPlanets(allPls)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const filterPlanets = () => {
    let filtered = [...allPlanets]

    if (searchTerm) {
      filtered = filtered.filter(planet =>
        planet.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setPlanets(filtered)
  }

  if (loading) {
    return <div className="loading">Загрузка планет...</div>
  }

  if (error) {
    return <div className="error">Ошибка: {error}</div>
  }

  return (
    <div className="planets">
      <h2 className="section-title">Планеты</h2>
      
      <div className="filters-section">
        <input
          type="text"
          placeholder="🔍 Поиск по названию..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <div className="results-count">
          Найдено: {planets.length}
        </div>
      </div>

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

      {planets.length === 0 && (
        <div className="no-results">
          Планеты не найдены. Попробуйте изменить поисковый запрос.
        </div>
      )}
    </div>
  )
}

export default Planets

