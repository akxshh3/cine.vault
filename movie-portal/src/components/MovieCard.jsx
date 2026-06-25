import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart, ImageIcon } from 'lucide-react';
import { WatchlistContext } from '../context/WatchlistContext';

export default function MovieCard({ movie }) {
  const { toggleWatchlist, watchlist } = useContext(WatchlistContext);
  
  const isSaved = watchlist.find(m => m.id === movie.id);
  const title = movie.title || movie.name || "Untitled";
  const year = (movie.release_date || movie.first_air_date || "").slice(0, 4);
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : null;
  const posterUrl = movie.poster_path 
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;

  const handleWatchlistClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWatchlist(movie);
  };

  return (
    <div className="movie-card">
      <Link to={`/movie/${movie.id}`} className="movie-card-link" aria-label={title}>
        <div className="movie-card-poster-container">
          {posterUrl ? (
            <img 
              src={posterUrl} 
              alt={`${title} poster`} 
              className="movie-card-poster"
              loading="lazy"
            />
          ) : (
            <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: 'var(--muted-foreground)' }}>
              <ImageIcon size={32} />
            </div>
          )}

          {rating && (
            <div className="movie-card-badge">
              <Star size={12} fill="var(--primary)" color="var(--primary)" />
              <span>{rating}</span>
            </div>
          )}

          <button 
            type="button"
            onClick={handleWatchlistClick} 
            className="movie-card-watchlist-btn"
            title={isSaved ? "Remove from watchlist" : "Add to watchlist"}
            aria-label={isSaved ? "Remove from watchlist" : "Add to watchlist"}
          >
            <Heart size={16} fill={isSaved ? "currentColor" : "none"} color={isSaved ? "var(--primary)" : "currentColor"} />
          </button>
        </div>

        <div className="movie-card-info">
          <h3 className="movie-card-title">{title}</h3>
          <div className="movie-card-footer">
            {year && <span>{year}</span>}
          </div>
        </div>
      </Link>
    </div>
  );
}