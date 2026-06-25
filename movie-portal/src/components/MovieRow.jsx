import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ImageIcon, Star } from 'lucide-react';
import { WatchlistContext } from '../context/WatchlistContext';

function RankedCard({ movie, rank }) {
  const { toggleWatchlist, watchlist } = useContext(WatchlistContext);
  const isSaved = watchlist.find(m => m.id === movie.id);
  const title = movie.title || movie.name || 'Untitled';
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w342${movie.poster_path}`
    : null;

  const handleWatchlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWatchlist(movie);
  };

  return (
    <div className="ranked-card-wrapper">
      <span className="rank-number">{rank}</span>
      <Link to={`/movie/${movie.id}`} className="ranked-card" aria-label={title}>
        <div className="ranked-card-poster">
          {posterUrl ? (
            <img src={posterUrl} alt={`${title} poster`} loading="lazy" />
          ) : (
            <div className="ranked-card-no-image"><ImageIcon size={28} /></div>
          )}
          <button
            type="button"
            onClick={handleWatchlist}
            className={`row-card-heart ${isSaved ? 'saved' : ''}`}
            aria-label={isSaved ? 'Remove from watchlist' : 'Add to watchlist'}
          >
            <Heart size={14} fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>
      </Link>
    </div>
  );
}

function RowCard({ movie }) {
  const { toggleWatchlist, watchlist } = useContext(WatchlistContext);
  const isSaved = watchlist.find(m => m.id === movie.id);
  const title = movie.title || movie.name || 'Untitled';
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w342${movie.poster_path}`
    : null;
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : null;

  const handleWatchlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWatchlist(movie);
  };

  return (
    <Link to={`/movie/${movie.id}`} className="row-card" aria-label={title}>
      <div className="row-card-poster">
        {posterUrl ? (
          <img src={posterUrl} alt={`${title} poster`} loading="lazy" />
        ) : (
          <div className="row-card-no-image"><ImageIcon size={28} /></div>
        )}
        {rating && (
          <div className="row-card-badge">
            <Star size={11} fill="var(--primary)" color="var(--primary)" />
            {rating}
          </div>
        )}
        <button
          type="button"
          onClick={handleWatchlist}
          className={`row-card-heart ${isSaved ? 'saved' : ''}`}
          aria-label={isSaved ? 'Remove from watchlist' : 'Add to watchlist'}
        >
          <Heart size={14} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
      </div>
      <p className="row-card-title">{title}</p>
    </Link>
  );
}

export default function MovieRow({ title, movies = [], ranked = false }) {
  if (!movies.length) return null;

  return (
    <section className="movie-row-section">
      <h2 className="movie-row-title">{title}</h2>
      <div className={`movie-row-scroll no-scrollbar ${ranked ? 'ranked' : ''}`}>
        {movies.slice(0, ranked ? 10 : 20).map((movie, idx) =>
          ranked ? (
            <RankedCard key={movie.id} movie={movie} rank={idx + 1} />
          ) : (
            <RowCard key={movie.id} movie={movie} />
          )
        )}
      </div>
    </section>
  );
}
