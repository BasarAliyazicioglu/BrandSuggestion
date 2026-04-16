import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <nav className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-mark">S</span>
          <span className="navbar__logo-text">StyleGuide</span>
        </Link>

        <div className="navbar__links">
          <Link to="/" className={`navbar__link ${location.pathname === '/' ? 'active' : ''}`}>
            Ana Sayfa
          </Link>
          <Link to="/brands" className={`navbar__link ${isActive('/brands') || isActive('/brand') ? 'active' : ''}`}>
            Markalar
          </Link>
          <Link to="/analytics" className={`navbar__link ${isActive('/analytics') ? 'active' : ''}`}>
            Analizler
          </Link>
          <Link to="/quiz" className="navbar__cta">
            Kişilik Testi
          </Link>
        </div>
      </div>
    </nav>
  );
}
