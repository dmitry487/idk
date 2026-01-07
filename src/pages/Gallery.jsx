import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './Gallery.css'

function Gallery() {
  const images = Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    title: `Изображение ${i + 1}`,
    url: `https://via.placeholder.com/600x400/000000/FFE81F?text=Star+Wars+${i + 1}`
  }))

  return (
    <div className="gallery-page">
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
            <Link to="/characters" className="nav-link">Персонажи</Link>
            <Link to="/gallery" className="nav-link active">Галерея</Link>
          </div>
        </div>
      </nav>

      <div className="gallery-content">
        <motion.h1 
          className="page-title"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Галерея
        </motion.h1>

        <div className="gallery-grid">
          {images.map((image, index) => (
            <motion.div
              key={image.id}
              className="gallery-item"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05, duration: 0.5 }}
              whileHover={{ scale: 1.05, zIndex: 10 }}
            >
              <img src={image.url} alt={image.title} />
              <div className="gallery-overlay">
                <h3>{image.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Gallery

