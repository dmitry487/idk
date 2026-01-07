import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './Characters.css'

function Characters() {
  const characters = [
    { name: 'Люк Скайуокер', role: 'Джедай', side: 'light' },
    { name: 'Дарт Вейдер', role: 'Ситх', side: 'dark' },
    { name: 'Йода', role: 'Мастер-джедай', side: 'light' },
    { name: 'Хан Соло', role: 'Контрабандист', side: 'light' },
    { name: 'Принцесса Лея', role: 'Лидер повстанцев', side: 'light' },
    { name: 'Оби-Ван Кеноби', role: 'Джедай', side: 'light' },
    { name: 'Император Палпатин', role: 'Ситх', side: 'dark' },
    { name: 'Боба Фетт', role: 'Охотник за головами', side: 'neutral' }
  ]

  return (
    <div className="characters-page">
      <div className="video-background">
        <div className="video-overlay"></div>
      </div>

      <nav className="premium-nav">
        <div className="nav-container">
          <Link to="/" className="logo">
            <span className="logo-text">STAR WARS</span>
          </Link>
          <div className="nav-links">
            <Link to="/" className="nav-link">Главная</Link>
            <Link to="/films" className="nav-link">Фильмы</Link>
            <Link to="/series" className="nav-link">Сериалы</Link>
            <Link to="/characters" className="nav-link active">Персонажи</Link>
            <Link to="/gallery" className="nav-link">Галерея</Link>
          </div>
        </div>
      </nav>

      <div className="characters-content">
        <motion.h1 
          className="page-title"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Персонажи
        </motion.h1>

        <div className="characters-grid">
          {characters.map((character, index) => (
            <motion.div
              key={index}
              className={`character-card ${character.side}`}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, rotateY: 5 }}
            >
              <div className="character-image"></div>
              <div className="character-info">
                <h3 className="character-name">{character.name}</h3>
                <p className="character-role">{character.role}</p>
                <div className={`character-side ${character.side}`}>
                  {character.side === 'light' ? '☀️ Светлая сторона' : 
                   character.side === 'dark' ? '🌑 Тёмная сторона' : 
                   '⚪ Нейтральный'}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Characters
