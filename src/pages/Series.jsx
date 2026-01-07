import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './Series.css'

function Series() {
  const series = [
    {
      id: 1,
      title: 'Мандалорец',
      seasons: 3,
      episodes: 24,
      year: '2019',
      description: 'Одинокий охотник за головами в далёкой галактике.',
      rating: '9.2',
      poster: 'https://via.placeholder.com/400x600/000000/FFE81F?text=The+Mandalorian'
    },
    {
      id: 2,
      title: 'Оби-Ван Кеноби',
      seasons: 1,
      episodes: 6,
      year: '2022',
      description: 'История легендарного джедая между эпизодами III и IV.',
      rating: '8.5',
      poster: 'https://via.placeholder.com/400x600/000000/FFE81F?text=Obi-Wan'
    },
    {
      id: 3,
      title: 'Андор',
      seasons: 1,
      episodes: 12,
      year: '2022',
      description: 'Происхождение повстанца Кассиана Андора.',
      rating: '9.0',
      poster: 'https://via.placeholder.com/400x600/000000/FFE81F?text=Andor'
    },
    {
      id: 4,
      title: 'Книга Бобы Фетта',
      seasons: 1,
      episodes: 7,
      year: '2021',
      description: 'Боба Фетт берёт под контроль преступный мир Татуина.',
      rating: '8.0',
      poster: 'https://via.placeholder.com/400x600/000000/FFE81F?text=Book+of+Boba'
    }
  ]

  return (
    <div className="series-page">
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
            <Link to="/series" className="nav-link active">Сериалы</Link>
            <Link to="/characters" className="nav-link">Персонажи</Link>
            <Link to="/gallery" className="nav-link">Галерея</Link>
          </div>
        </div>
      </nav>

      <div className="series-content">
        <motion.h1 
          className="page-title"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Сериалы
        </motion.h1>

        <div className="series-grid">
          {series.map((item, index) => (
            <motion.div
              key={item.id}
              className="series-card"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -10 }}
            >
              <div className="series-poster">
                <img src={item.poster} alt={item.title} />
                <div className="series-overlay">
                  <button className="play-button-large">▶ Смотреть</button>
                </div>
                <div className="series-rating">{item.rating}</div>
              </div>
              <div className="series-info">
                <h3 className="series-title">{item.title}</h3>
                <div className="series-meta">
                  <span>{item.year}</span>
                  <span>•</span>
                  <span>{item.seasons} сезон{item.seasons > 1 ? 'а' : ''}</span>
                  <span>•</span>
                  <span>{item.episodes} серий</span>
                </div>
                <p className="series-description">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Series

