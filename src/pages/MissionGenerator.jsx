import { useState, useEffect } from 'react'
import './MissionGenerator.css'

function MissionGenerator() {
  const [characters, setCharacters] = useState([])
  const [planets, setPlanets] = useState([])
  const [starships, setStarships] = useState([])
  const [mission, setMission] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [charsRes, planetsRes, shipsRes] = await Promise.all([
        fetch('https://swapi.py4e.com/api/people/'),
        fetch('https://swapi.py4e.com/api/planets/'),
        fetch('https://swapi.py4e.com/api/starships/')
      ])

      const [charsData, planetsData, shipsData] = await Promise.all([
        charsRes.json(),
        planetsRes.json(),
        shipsRes.json()
      ])

      setCharacters(charsData.results)
      setPlanets(planetsData.results)
      setStarships(shipsData.results)
      setLoading(false)
    } catch (error) {
      console.error('Ошибка загрузки данных:', error)
      setLoading(false)
    }
  }

  const missionTypes = [
    'Спасение заложников',
    'Уничтожение базы',
    'Доставка груза',
    'Разведка территории',
    'Захват вражеского корабля',
    'Защита союзников',
    'Поиск артефакта',
    'Устранение цели'
  ]

  const generateMission = () => {
    const randomChar = characters[Math.floor(Math.random() * characters.length)]
    const randomPlanet = planets[Math.floor(Math.random() * planets.length)]
    const randomShip = starships[Math.floor(Math.random() * starships.length)]
    const randomType = missionTypes[Math.floor(Math.random() * missionTypes.length)]
    const difficulty = ['Легкая', 'Средняя', 'Сложная', 'Экстремальная'][Math.floor(Math.random() * 4)]
    const reward = Math.floor(Math.random() * 50000) + 10000

    setMission({
      type: randomType,
      character: randomChar,
      planet: randomPlanet,
      starship: randomShip,
      difficulty,
      reward,
      id: Date.now()
    })
  }

  if (loading) {
    return <div className="loading">Загрузка генератора миссий...</div>
  }

  return (
    <div className="mission-generator">
      <h2 className="page-title">🎯 Генератор Миссий</h2>
      
      <div className="generator-controls">
        <button onClick={generateMission} className="generate-btn">
          Сгенерировать Миссию
        </button>
      </div>

      {mission && (
        <div className="mission-card">
          <div className="mission-header">
            <h3 className="mission-type">{mission.type}</h3>
            <span className={`difficulty-badge ${mission.difficulty.toLowerCase()}`}>
              {mission.difficulty}
            </span>
          </div>

          <div className="mission-content">
            <div className="mission-section">
              <h4 className="section-title">🎭 Персонаж</h4>
              <div className="mission-info">
                <p className="info-name">{mission.character.name}</p>
                <p className="info-detail">Рост: {mission.character.height} см</p>
                <p className="info-detail">Вес: {mission.character.mass} кг</p>
              </div>
            </div>

            <div className="mission-section">
              <h4 className="section-title">🪐 Планета</h4>
              <div className="mission-info">
                <p className="info-name">{mission.planet.name}</p>
                <p className="info-detail">Климат: {mission.planet.climate}</p>
                <p className="info-detail">Терраин: {mission.planet.terrain}</p>
              </div>
            </div>

            <div className="mission-section">
              <h4 className="section-title">🚀 Корабль</h4>
              <div className="mission-info">
                <p className="info-name">{mission.starship.name}</p>
                <p className="info-detail">Модель: {mission.starship.model}</p>
                <p className="info-detail">Класс: {mission.starship.starship_class}</p>
              </div>
            </div>
          </div>

          <div className="mission-reward">
            <span className="reward-label">Награда:</span>
            <span className="reward-amount">{mission.reward.toLocaleString('ru-RU')} кредитов</span>
          </div>
        </div>
      )}

      <div className="mission-history">
        <h3>История миссий</h3>
        <p className="history-note">Сгенерируйте миссию, чтобы увидеть её здесь</p>
      </div>
    </div>
  )
}

export default MissionGenerator

