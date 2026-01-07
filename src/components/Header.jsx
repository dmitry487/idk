import './Header.css'

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <h1 className="header-title">
          <span className="star-wars-text">STAR WARS</span>
          <span className="encyclopedia-text">ЭНЦИКЛОПЕДИЯ</span>
        </h1>
        <p className="header-subtitle">Исследуйте галактику далёкой-далёкой галактики</p>
      </div>
      <div className="stars-background"></div>
    </header>
  )
}

export default Header

