import { useState, useEffect } from 'react'
import './BattleArena.css'

function BattleArena() {
  const [characters, setCharacters] = useState([])
  const [fighter1, setFighter1] = useState(null)
  const [fighter2, setFighter2] = useState(null)
  const [battleResult, setBattleResult] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchAllCharacters()
  }, [])

  const fetchAllCharacters = async () => {
    try {
      const allChars = []
      let page = 1
      let hasMore = true

      while (hasMore) {
        const response = await fetch(`https://swapi.py4e.com/api/people/?page=${page}`)
        const data = await response.json()
        allChars.push(...data.results)
        hasMore = data.next !== null
        page++
      }

      setCharacters(allChars)
      setLoading(false)
    } catch (error) {
      console.error('Ошибка загрузки персонажей:', error)
      setLoading(false)
    }
  }

  const calculatePower = (character) => {
    const height = parseInt(character.height) || 0
    const mass = parseInt(character.mass) || 0
    return (height * 0.5) + (mass * 2) + Math.random() * 100
  }

  const startBattle = () => {
    if (!fighter1 || !fighter2) return

    const power1 = calculatePower(fighter1)
    const power2 = calculatePower(fighter2)

    const winner = power1 > power2 ? fighter1 : fighter2
    const loser = power1 > power2 ? fighter2 : fighter1
    const winnerPower = Math.max(power1, power2)
    const loserPower = Math.min(power1, power2)

    setBattleResult({
      winner,
      loser,
      winnerPower: Math.round(winnerPower),
      loserPower: Math.round(loserPower),
      damage: Math.round(winnerPower - loserPower)
    })
  }

  const resetBattle = () => {
    setFighter1(null)
    setFighter2(null)
    setBattleResult(null)
  }

  if (loading) {
    return <div className="loading">Загрузка арены...</div>
  }

  return (
    <div className="battle-arena">
      <h2 className="page-title">⚔️ Арена Битв</h2>
      
      <div className="battle-container">
        <div className="fighters-section">
          <div className="fighter-select">
            <h3>Боец 1</h3>
            <select 
              value={fighter1?.name || ''} 
              onChange={(e) => {
                const char = characters.find(c => c.name === e.target.value)
                setFighter1(char)
                setBattleResult(null)
              }}
              className="fighter-select-input"
            >
              <option value="">Выберите бойца</option>
              {characters.map((char, idx) => (
                <option key={idx} value={char.name}>{char.name}</option>
              ))}
            </select>
            {fighter1 && (
              <div className="fighter-stats">
                <p>Рост: {fighter1.height} см</p>
                <p>Вес: {fighter1.mass} кг</p>
                <p>Сила: {Math.round(calculatePower(fighter1))}</p>
              </div>
            )}
          </div>

          <div className="vs-divider">
            <span className="vs-text">VS</span>
          </div>

          <div className="fighter-select">
            <h3>Боец 2</h3>
            <select 
              value={fighter2?.name || ''} 
              onChange={(e) => {
                const char = characters.find(c => c.name === e.target.value)
                setFighter2(char)
                setBattleResult(null)
              }}
              className="fighter-select-input"
            >
              <option value="">Выберите бойца</option>
              {characters.map((char, idx) => (
                <option key={idx} value={char.name}>{char.name}</option>
              ))}
            </select>
            {fighter2 && (
              <div className="fighter-stats">
                <p>Рост: {fighter2.height} см</p>
                <p>Вес: {fighter2.mass} кг</p>
                <p>Сила: {Math.round(calculatePower(fighter2))}</p>
              </div>
            )}
          </div>
        </div>

        <div className="battle-controls">
          <button 
            onClick={startBattle} 
            disabled={!fighter1 || !fighter2}
            className="battle-btn"
          >
            НАЧАТЬ БИТВУ
          </button>
          <button 
            onClick={resetBattle}
            className="reset-btn"
          >
            Сбросить
          </button>
        </div>

        {battleResult && (
          <div className="battle-result">
            <div className="result-header">
              <h3>🏆 ПОБЕДИТЕЛЬ</h3>
            </div>
            <div className="winner-card">
              <h2 className="winner-name">{battleResult.winner.name}</h2>
              <div className="result-stats">
                <p>Сила: {battleResult.winnerPower}</p>
                <p>Урон: {battleResult.damage}</p>
              </div>
            </div>
            <div className="loser-info">
              <p>{battleResult.loser.name} проиграл с силой {battleResult.loserPower}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default BattleArena

