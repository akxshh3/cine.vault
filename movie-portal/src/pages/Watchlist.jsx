import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ArrowLeft } from 'lucide-react';
import { WatchlistContext } from '../context/WatchlistContext';
import MovieCard from '../components/MovieCard';

export default function Watchlist() {
  const { watchlist } = useContext(WatchlistContext);

  return (
    <div className="watchlist-page page-container">
      <div className="section-heading-row">
        <span className="section-bar" />
        <h2 className="section-heading">My Watchlist</h2>
      </div>

      {watchlist.length === 0 ? (
        <div style={{
          minHeight: '380px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'var(--muted)',
          gap: '14px',
          background: 'var(--bg-card)',
          borderRadius: '14px',
          border: '1px dashed rgba(255,255,255,0.1)',
          padding: '40px',
          marginTop: '8px',
        }}>
          <Heart size={52} color="var(--primary)" style={{ opacity: 0.55 }} />
          <p style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--foreground)' }}>
            Your watchlist is empty
          </p>
          <p style={{ fontSize: '0.88rem', maxWidth: '280px', textAlign: 'center', lineHeight: 1.5 }}>
            Browse movies and tap the ♥ to save them here for later.
          </p>
          <Link to="/" className="hero-btn primary-btn" style={{ marginTop: '8px', fontSize: '0.88rem', padding: '10px 22px' }}>
            <ArrowLeft size={15} /> Explore Movies
          </Link>
        </div>
      ) : (
        <div className="movie-grid">
          {watchlist.map(movie => <MovieCard key={movie.id} movie={movie} />)}
        </div>
      )}
    </div>
  );
}