import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, Star, Heart, Info } from 'lucide-react';
import { useContext } from 'react';
import { WatchlistContext } from '../context/WatchlistContext';
import { getMovieVideos } from '../api/tmdb';
import TrailerModal from './TrailerModal';

export default function MovieHero({ movie }) {
  const { watchlist, toggleWatchlist } = useContext(WatchlistContext);
  const [trailer, setTrailer] = useState(null);
  const [showTrailer, setShowTrailer] = useState(false);

  useEffect(() => {
    if (!movie?.id) return;
    getMovieVideos(movie.id)
      .then(res => {
        const vids = (res.data.results || []).filter(
          v => v.site === 'YouTube' && (v.type === 'Trailer' || v.type === 'Teaser')
        );
        vids.sort((a, b) => {
          if (a.type === 'Trailer' && b.type !== 'Trailer') return -1;
          if (a.official && !b.official) return -1;
          return 0;
        });
        if (vids.length > 0) setTrailer(vids[0]);
      })
      .catch(() => {});
  }, [movie?.id]);

  if (!movie) return null;

  const title = movie.title || movie.name || 'Featured';
  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
    : movie.poster_path
    ? `https://image.tmdb.org/t/p/w780${movie.poster_path}`
    : null;
  const year = (movie.release_date || movie.first_air_date || '').slice(0, 4);
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : null;
  const isSaved = watchlist.find(m => m.id === movie.id);

  return (
    <>
      {showTrailer && trailer && (
        <TrailerModal
          videoKey={trailer.key}
          title={`${title} — ${trailer.name}`}
          onClose={() => setShowTrailer(false)}
        />
      )}

      <section
        className="movie-hero"
        style={{ backgroundImage: backdropUrl ? `url(${backdropUrl})` : 'none' }}
      >
        <div className="movie-hero-overlay-horizontal" />
        <div className="movie-hero-overlay-vertical" />

        <div className="movie-hero-content">
          <div className="movie-hero-meta">
            {rating && (
              <span className="movie-hero-rating">
                <Star className="hero-star-icon" size={15} fill="currentColor" />
                {rating}
              </span>
            )}
            {year && <span className="movie-hero-year">{year}</span>}
          </div>

          <h1 className="movie-hero-title">{title}</h1>

          {movie.overview && (
            <p className="movie-hero-overview">{movie.overview}</p>
          )}

          <div className="movie-hero-buttons">
            {trailer ? (
              <button
                className="hero-btn primary-btn"
                onClick={() => setShowTrailer(true)}
              >
                <Play size={17} fill="currentColor" />
                Watch Trailer
              </button>
            ) : (
              <Link to={`/movie/${movie.id}`} className="hero-btn primary-btn">
                <Play size={17} fill="currentColor" />
                More Details
              </Link>
            )}

            <button
              onClick={() => toggleWatchlist(movie)}
              className={`hero-btn secondary-btn ${isSaved ? 'in-watchlist' : ''}`}
            >
              <Heart size={17} fill={isSaved ? 'currentColor' : 'none'} />
              {isSaved ? 'In Watchlist' : 'Watchlist'}
            </button>

            <Link to={`/movie/${movie.id}`} className="hero-btn secondary-btn">
              <Info size={17} />
              Details
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
