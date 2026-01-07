import { useState, useEffect } from 'react'
import './GalaxyMap.css'

function GalaxyMap() {
  const [planets, setPlanets] = useState([])
  const [selectedPlanet, setSelectedPlanet] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAllPlanets()
  }, [])

  const fetchAllPlanets = async () => {
    try {
      const allPlanets = []
      let page = 1
      let hasMore = true

      while (hasMore) {
        const response = await fetch(`https://swapi.py4e.com/api/planets/?page=${page}`)
        const data = await response.json()
        allPlanets.push(...data.results)
        hasMore = data.next !== null
        page++
      }

      setPlanets(allPlanets)
      setLoading(false)
    } catch (error) {
      console.error('Ошибка загрузки планет:', error)
      setLoading(false)
    }
  }

  const getRandomPosition = (index) => {
    const angle = (index / planets.length) * Math.PI * 2
    const radius = 200 + Math.random() * 150
    return {
      x: Math.cos(angle) * radius,
      y: Math.sin(angle) * radius
    }
  }

  if (loading) {
    return <div className="loading">Загрузка карты галактики...</div>
  }

  return (
    <div className="galaxy-map">
      <h2 className="page-title">🌌 Карта Галактики</h2>
      
      <div className="galaxy-container">
        <div className="map-view">
          <svg className="galaxy-svg" viewBox="-400 -400 800 800">
            {planets.map((planet, index) => {
              const pos = getRandomPosition(index)
              return (
                <g key={index}>
                  <circle
                    cx={pos.x}
                    cy={pos.y}
                    r="8"
                    fill={selectedPlanet?.name === planet.name ? '#FFE81F' : '#1E90FF'}
                    className="planet-dot"
                    onClick={() => setSelectedPlanet(planet)}
                    style={{ cursor: 'pointer' }}
                  />
                  {selectedPlanet?.name === planet.name && (
                    <text
                      x={pos.x}
                      y={pos.y - 15}
                      fill="#FFE81F"
                      fontSize="12"
                      textAnchor="middle"
                      className="planet-label"
                    >
                      {planet.name}
                    </text>
                  )}
                </g>
              )
            })}
            <circle cx="0" cy="0" r="3" fill="#FFE81F" className="galaxy-center" />
          </svg>
        </div>

        <div className="planets-list">
          <h3>Планеты ({planets.length})</h3>
          <div className="planets-scroll">
            {planets.map((planet, index) => (
              <div
                key={index}
                className={`planet-item ${selectedPlanet?.name === planet.name ? 'selected' : ''}`}
                onClick={() => setSelectedPlanet(planet)}
              >
                <span className="planet-icon">🪐</span>
                <span className="planet-name">{planet.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {selectedPlanet && (
        <div className="planet-details">
          <h3 className="details-title">{selectedPlanet.name}</h3>
          <div className="details-grid">
            <div className="detail-item">
              <span className="detail-label">Климат:</span>
              <span className="detail-value">{selectedPlanet.climate}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Терраин:</span>
              <span className="detail-value">{selectedPlanet.terrain}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Население:</span>
              <span className="detail-value">
                {selectedPlanet.population !== 'unknown'
                  ? parseInt(selectedPlanet.population).toLocaleString('ru-RU')
                  : 'Неизвестно'}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Диаметр:</span>
              <span className="detail-value">{selectedPlanet.diameter} км</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Период вращения:</span>
              <span className="detail-value">{selectedPlanet.rotation_period} часов</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Орбитальный период:</span>
              <span className="detail-value">{selectedPlanet.orbital_period} дней</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default GalaxyMap

