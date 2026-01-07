import { Link, useLocation } from 'react-router-dom'
import './Navigation.css'

function Navigation() {
  const location = useLocation()
  
  const tabs = [
    { id: 'home', path: '/', label: 'Главная', icon: '🏠' },
    { id: 'characters', path: '/characters', label: 'Персонажи', icon: '👤' },
    { id: 'planets', path: '/planets', label: 'Планеты', icon: '🪐' },
    { id: 'starships', path: '/starships', label: 'Корабли', icon: '🚀' },
    { id: 'battle', path: '/battle', label: 'Арена', icon: '⚔️' },
    { id: 'galaxy', path: '/galaxy', label: 'Галактика', icon: '🌌' },
    { id: 'missions', path: '/missions', label: 'Миссии', icon: '🎯' },
    { id: 'quiz', path: '/quiz', label: 'Викторина', icon: '🧠' },
    { id: 'compare', path: '/compare', label: 'Сравнение', icon: '⚖️' }
  ]

  return (
    <nav className="navigation">
      <div className="nav-container">
        {tabs.map(tab => (
          <Link
            key={tab.id}
            to={tab.path}
            className={`nav-button ${location.pathname === tab.path ? 'active' : ''}`}
          >
            <span className="nav-icon">{tab.icon}</span>
            <span className="nav-label">{tab.label}</span>
          </Link>
        ))}
      </div>
    </nav>
  )
}

export default Navigation
