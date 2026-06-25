import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { Search, Clapperboard, Heart, Home, TrendingUp, X } from 'lucide-react';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setQuery(params.get('q') || '');
    setSearchOpen(false); // close search on nav
  }, [location]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (q) navigate(`/?q=${encodeURIComponent(q)}`);
    else navigate('/');
    setSearchOpen(false);
  };

  const isActive = (path, cat) => {
    const params = new URLSearchParams(location.search);
    const currentCat = params.get('cat');
    if (path === '/watchlist') return location.pathname === '/watchlist';
    if (location.pathname !== '/' || params.get('q')) return false;
    if (cat === 'popular') return !currentCat || currentCat === 'popular';
    return currentCat === cat;
  };

  return (
    <>
      {/* ── Desktop / Tablet Navbar ── */}
      <header className="navbar-header">
        <div className="navbar-container">
          <Link to="/" className="navbar-logo">
            <Clapperboard className="logo-icon" size={22} />
            <span className="logo-text">CineVault</span>
          </Link>

          <nav className="navbar-nav">
            <Link to="/" className={`nav-link ${isActive('/', 'popular') ? 'active' : ''}`}>
              Home
            </Link>
            <Link to="/?cat=popular" className={`nav-link ${isActive('/', 'popular') ? 'active' : ''}`}>
              Popular
            </Link>
            <Link to="/?cat=top_rated" className={`nav-link ${isActive('/', 'top_rated') ? 'active' : ''}`}>
              Top Rated
            </Link>
            <Link to="/watchlist" className={`nav-link ${isActive('/watchlist') ? 'active' : ''}`}>
              <Heart size={14} className="watchlist-icon-inline" />
              Watchlist
            </Link>
          </nav>

          {/* Desktop search */}
          <form onSubmit={handleSubmit} className="navbar-search-form">
            <div className="search-input-wrapper">
              <Search className="search-icon" size={15} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search movies..."
                className="navbar-search-input"
              />
            </div>
          </form>

          {/* Mobile search toggle */}
          <button
            className="mobile-search-toggle"
            onClick={() => setSearchOpen(v => !v)}
            aria-label="Search"
          >
            {searchOpen ? <X size={20} /> : <Search size={20} />}
          </button>
        </div>

        {/* Mobile search bar (slides down) */}
        {searchOpen && (
          <div className="mobile-search-bar">
            <form onSubmit={handleSubmit} style={{ width: '100%' }}>
              <div className="search-input-wrapper">
                <Search className="search-icon" size={15} />
                <input
                  autoFocus
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search movies…"
                  className="navbar-search-input"
                />
              </div>
            </form>
          </div>
        )}
      </header>

      {/* ── Mobile Bottom Tab Bar ── */}
      <nav className="mobile-tab-bar">
        <Link to="/" className={`tab-item ${isActive('/', 'popular') ? 'active' : ''}`}>
          <Home size={22} />
          <span>Home</span>
        </Link>
        <Link to="/?cat=popular" className={`tab-item ${isActive('/', 'popular') ? 'active' : ''}`}>
          <TrendingUp size={22} />
          <span>Popular</span>
        </Link>
        <Link to="/watchlist" className={`tab-item ${isActive('/watchlist') ? 'active' : ''}`}>
          <Heart size={22} />
          <span>Watchlist</span>
        </Link>
      </nav>
    </>
  );
}