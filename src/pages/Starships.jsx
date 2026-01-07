import { useState, useEffect } from 'react'
import '../components/Starships.css'

function Starships() {
  const [allStarships, setAllStarships] = useState([])
  const [starships, setStarships] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    fetchAllStarships()
  }, [])

  useEffect(() => {
    filterStarships()
  }, [searchTerm, allStarships])

  const fetchAllStarships = async () => {
    try {
      const allShips = []
      let page = 1
      let hasMore = true

      while (hasMore) {
        const response = await fetch(`https://swapi.py4e.com/api/starships/?page=${page}`)
        if (!response.ok) throw new Error('Ошибка загрузки данных')
        const data = await response.json()
        allShips.push(...data.results)
        hasMore = data.next !== null
        page++
      }

      setAllStarships(allShips)
      setStarships(allShips)
      setError(null)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const filterStarships = () => {
    let filtered = [...allStarships]

    if (searchTerm) {
      filtered = filtered.filter(ship =>
        ship.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ship.model.toLowerCase().includes(searchTerm.toLowerCase())
      )
    }

    setStarships(filtered)
  }

  if (loading) {
    return <div className="loading">Загрузка кораблей...</div>
  }

  if (error) {
    return <div className="error">Ошибка: {error}</div>
  }

  return (
    <div className="starships">
      <h2 className="section-title">Космические корабли</h2>
      
      <div className="filters-section">
        <input
          type="text"
          placeholder="🔍 Поиск по названию или модели..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
        <div className="results-count">
          Найдено: {starships.length}
        </div>
      </div>

      <div className="cards-grid">
        {starships.map((starship, index) => (
          <div key={index} className="starship-card">
            <div className="card-header">
              <h3 className="card-title">{starship.name}</h3>
            </div>
            <div className="card-body">
              <div className="info-row">
                <span className="info-label">Модель:</span>
                <span className="info-value">{starship.model}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Производитель:</span>
                <span className="info-value">{starship.manufacturer}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Стоимость:</span>
                <span className="info-value">
                  {starship.cost_in_credits !== 'unknown'
                    ? `${parseInt(starship.cost_in_credits).toLocaleString('ru-RU')} кредитов`
                    : 'Неизвестно'}
                </span>
              </div>
              <div className="info-row">
                <span className="info-label">Длина:</span>
                <span className="info-value">{starship.length} м</span>
              </div>
              <div className="info-row">
                <span className="info-label">Макс. скорость:</span>
                <span className="info-value">
                  {starship.max_atmosphering_speed !== 'n/a' && starship.max_atmosphering_speed !== 'unknown'
                    ? `${starship.max_atmosphering_speed} км/ч`
                    : 'N/A'}
                </span>
              </div>
              <div className="info-row">
                <span className="info-label">Экипаж:</span>
                <span className="info-value">{starship.crew}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Пассажиры:</span>
                <span className="info-value">{starship.passengers}</span>
              </div>
              <div className="info-row">
                <span className="info-label">Грузоподъёмность:</span>
                <span className="info-value">
                  {starship.cargo_capacity !== 'unknown'
                    ? `${parseInt(starship.cargo_capacity).toLocaleString('ru-RU')} кг`
                    : 'Неизвестно'}
                </span>
              </div>
              <div className="info-row">
                <span className="info-label">Класс:</span>
                <span className="info-value">{starship.starship_class}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {starships.length === 0 && (
        <div className="no-results">
          Корабли не найдены. Попробуйте изменить поисковый запрос.
        </div>
      )}
    </div>
  )
}

export default Starships

