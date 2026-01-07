import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './Films.css'

function Films() {
  const [selectedFilm, setSelectedFilm] = useState(null)

  const films = [
    {
      id: 1,
      title: 'Новая надежда',
      year: '1977',
      director: 'Джордж Лукас',
      description: 'Люк Скайуокер присоединяется к повстанцам и помогает спасти принцессу Лею.',
      duration: '121 мин',
      rating: '9.2',
      poster: 'https://via.placeholder.com/400x600/000000/FFE81F?text=Star+Wars+IV'
    },
    {
      id: 2,
      title: 'Империя наносит ответный удар',
      year: '1980',
      director: 'Ирвин Кершнер',
      description: 'Люк обучается у мастера-джедая Йоды, пока Империя охотится за повстанцами.',
      duration: '124 мин',
      rating: '9.5',
      poster: 'https://via.placeholder.com/400x600/000000/FFE81F?text=Star+Wars+V'
    },
    {
      id: 3,
      title: 'Возвращение джедая',
      year: '1983',
      director: 'Ричард Маркуанд',
      description: 'Финальная битва между повстанцами и Империей.',
      duration: '131 мин',
      rating: '9.0',
      poster: 'https://via.placeholder.com/400x600/000000/FFE81F?text=Star+Wars+VI'
    },
    {
      id: 4,
      title: 'Пробуждение силы',
      year: '2015',
      director: 'Дж.Дж. Абрамс',
      description: 'Новое поколение героев вступает в борьбу со злом.',
      duration: '138 мин',
      rating: '8.5',
      poster: 'https://via.placeholder.com/400x600/000000/FFE81F?text=Star+Wars+VII'
    },
    {
      id: 5,
      title: 'Последний джедай',
      year: '2017',
      director: 'Райан Джонсон',
      description: 'Рей продолжает обучение у Люка Скайуокера.',
      duration: '152 мин',
      rating: '8.0',
      poster: 'https://via.placeholder.com/400x600/000000/FFE81F?text=Star+Wars+VIII'
    },
    {
      id: 6,
      title: 'Скайуокер. Восход',
      year: '2019',
      director: 'Дж.Дж. Абрамс',
      description: 'Финальная глава саги Скайуокеров.',
      duration: '142 мин',
      rating: '7.8',
      poster: 'https://via.placeholder.com/400x600/000000/FFE81F?text=Star+Wars+IX'
    }
  ]

  return (
    <div className="films-page">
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
            <Link to="/films" className="nav-link active">Фильмы</Link>
            <Link to="/series" className="nav-link">Сериалы</Link>
            <Link to="/characters" className="nav-link">Персонажи</Link>
            <Link to="/gallery" className="nav-link">Галерея</Link>
          </div>
        </div>
      </nav>

      <div className="films-content">
        <motion.h1 
          className="page-title"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Фильмы
        </motion.h1>

        <div className="films-grid">
          {films.map((film, index) => (
            <motion.div
              key={film.id}
              className="film-card"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ scale: 1.05, y: -10 }}
              onClick={() => setSelectedFilm(film)}
            >
              <div className="film-poster">
                <img src={film.poster} alt={film.title} />
                <div className="film-overlay">
                  <button className="play-button-large">▶ Смотреть</button>
                </div>
                <div className="film-rating">{film.rating}</div>
              </div>
              <div className="film-info">
                <h3 className="film-title">{film.title}</h3>
                <div className="film-meta">
                  <span>{film.year}</span>
                  <span>•</span>
                  <span>{film.duration}</span>
                </div>
                <p className="film-director">Режиссёр: {film.director}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {selectedFilm && (
        <motion.div
          className="film-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => setSelectedFilm(null)}
        >
          <motion.div
            className="modal-content"
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button className="close-button" onClick={() => setSelectedFilm(null)}>×</button>
            <div className="modal-poster">
              <img src={selectedFilm.poster} alt={selectedFilm.title} />
            </div>
            <div className="modal-info">
              <h2>{selectedFilm.title}</h2>
              <p className="modal-description">{selectedFilm.description}</p>
              <div className="modal-details">
                <div className="detail-item">
                  <span className="detail-label">Год:</span>
                  <span className="detail-value">{selectedFilm.year}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Режиссёр:</span>
                  <span className="detail-value">{selectedFilm.director}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Длительность:</span>
                  <span className="detail-value">{selectedFilm.duration}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">Рейтинг:</span>
                  <span className="detail-value">{selectedFilm.rating}/10</span>
                </div>
              </div>
              <button className="watch-button">▶ Смотреть фильм</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}

export default Films

