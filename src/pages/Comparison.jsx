import { useState, useEffect } from 'react'
import './Comparison.css'

function Comparison() {
  const [type, setType] = useState('characters')
  const [items, setItems] = useState([])
  const [item1, setItem1] = useState(null)
  const [item2, setItem2] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchData()
  }, [type])

  const fetchData = async () => {
    setLoading(true)
    try {
      let url = ''
      if (type === 'characters') {
        url = 'https://swapi.py4e.com/api/people/'
      } else if (type === 'starships') {
        url = 'https://swapi.py4e.com/api/starships/'
      }

      const response = await fetch(url)
      const data = await response.json()
      setItems(data.results)
      setItem1(null)
      setItem2(null)
      setLoading(false)
    } catch (error) {
      console.error('Ошибка загрузки данных:', error)
      setLoading(false)
    }
  }

  const getComparisonFields = () => {
    if (type === 'characters') {
      return [
        { label: 'Имя', key: 'name' },
        { label: 'Рост', key: 'height', suffix: ' см' },
        { label: 'Вес', key: 'mass', suffix: ' кг' },
        { label: 'Цвет волос', key: 'hair_color' },
        { label: 'Цвет кожи', key: 'skin_color' },
        { label: 'Цвет глаз', key: 'eye_color' },
        { label: 'Год рождения', key: 'birth_year' },
        { label: 'Пол', key: 'gender' }
      ]
    } else {
      return [
        { label: 'Название', key: 'name' },
        { label: 'Модель', key: 'model' },
        { label: 'Производитель', key: 'manufacturer' },
        { label: 'Стоимость', key: 'cost_in_credits', suffix: ' кредитов' },
        { label: 'Длина', key: 'length', suffix: ' м' },
        { label: 'Макс. скорость', key: 'max_atmosphering_speed', suffix: ' км/ч' },
        { label: 'Экипаж', key: 'crew' },
        { label: 'Пассажиры', key: 'passengers' },
        { label: 'Класс', key: 'starship_class' }
      ]
    }
  }

  const getValue = (item, field) => {
    const value = item[field.key]
    if (value === 'unknown' || value === 'n/a') return 'Неизвестно'
    if (field.key === 'cost_in_credits' && value !== 'unknown') {
      return parseInt(value).toLocaleString('ru-RU')
    }
    return value
  }

  if (loading) {
    return <div className="loading">Загрузка данных...</div>
  }

  const fields = getComparisonFields()

  return (
    <div className="comparison">
      <h2 className="page-title">⚖️ Сравнение</h2>
      
      <div className="comparison-controls">
        <div className="type-selector">
          <button
            className={`type-btn ${type === 'characters' ? 'active' : ''}`}
            onClick={() => setType('characters')}
          >
            Персонажи
          </button>
          <button
            className={`type-btn ${type === 'starships' ? 'active' : ''}`}
            onClick={() => setType('starships')}
          >
            Корабли
          </button>
        </div>
      </div>

      <div className="comparison-container">
        <div className="comparison-item">
          <h3 className="item-title">Выберите {type === 'characters' ? 'персонажа' : 'корабль'}</h3>
          <select
            value={item1?.name || ''}
            onChange={(e) => {
              const selected = items.find(i => i.name === e.target.value)
              setItem1(selected)
            }}
            className="item-select"
          >
            <option value="">Выберите...</option>
            {items.map((item, idx) => (
              <option key={idx} value={item.name}>{item.name}</option>
            ))}
          </select>
          {item1 && (
            <div className="item-preview">
              <h4>{item1.name}</h4>
            </div>
          )}
        </div>

        <div className="vs-divider">
          <span className="vs-text">VS</span>
        </div>

        <div className="comparison-item">
          <h3 className="item-title">Выберите {type === 'characters' ? 'персонажа' : 'корабль'}</h3>
          <select
            value={item2?.name || ''}
            onChange={(e) => {
              const selected = items.find(i => i.name === e.target.value)
              setItem2(selected)
            }}
            className="item-select"
          >
            <option value="">Выберите...</option>
            {items.map((item, idx) => (
              <option key={idx} value={item.name}>{item.name}</option>
            ))}
          </select>
          {item2 && (
            <div className="item-preview">
              <h4>{item2.name}</h4>
            </div>
          )}
        </div>
      </div>

      {item1 && item2 && (
        <div className="comparison-table">
          <h3 className="table-title">Детальное сравнение</h3>
          <table className="comparison-table-content">
            <thead>
              <tr>
                <th>Характеристика</th>
                <th>{item1.name}</th>
                <th>{item2.name}</th>
                <th>Победитель</th>
              </tr>
            </thead>
            <tbody>
              {fields.map((field, idx) => {
                const val1 = getValue(item1, field)
                const val2 = getValue(item2, field)
                let winner = null
                
                if (field.key === 'height' || field.key === 'mass' || field.key === 'length') {
                  const num1 = parseInt(val1) || 0
                  const num2 = parseInt(val2) || 0
                  winner = num1 > num2 ? 1 : num2 > num1 ? 2 : null
                } else if (field.key === 'cost_in_credits') {
                  const num1 = parseInt(item1[field.key]) || 0
                  const num2 = parseInt(item2[field.key]) || 0
                  winner = num1 > num2 ? 1 : num2 > num1 ? 2 : null
                }

                return (
                  <tr key={idx}>
                    <td className="field-label">{field.label}</td>
                    <td className={winner === 1 ? 'winner' : ''}>
                      {val1}{field.suffix || ''}
                    </td>
                    <td className={winner === 2 ? 'winner' : ''}>
                      {val2}{field.suffix || ''}
                    </td>
                    <td className="winner-cell">
                      {winner === 1 ? '🏆' : winner === 2 ? '🏆' : '—'}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default Comparison

