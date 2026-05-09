import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'
import navIcon from '../nav-icon.svg'

function Navbar() {
  const location = useLocation()

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <img src={navIcon} alt="Nav Icon" width="40" height="40" />
        </div>

        <div className="navbar-links">
          <Link 
            to="/" 
            className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
          >
            Presentacion
          </Link>
          <Link 
            to="/materias" 
            className={`nav-link ${location.pathname === '/materias' ? 'active' : ''}`}
          >
            Materias
          </Link>
          <Link 
            to="/favoritos" 
            className={`nav-link ${location.pathname === '/favoritos' ? 'active' : ''}`}
          >
            Favoritos
          </Link>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
