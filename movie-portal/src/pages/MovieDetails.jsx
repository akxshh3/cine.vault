import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Calendar, Clock, Heart, ArrowLeft, ImageIcon, Play } from 'lucide-react';
import { getMovieDetails, getMovieCredits, getMovieVideos } from '../api/tmdb';
import { WatchlistContext } from '../context/WatchlistContext';
import TrailerModal from '../components/TrailerModal';

export default function MovieDetails() {
  const { id } = useParams();
  const { watchlist, toggleWatchlist } = useContext(WatchlistContext);
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [trailers, setTrailers] = useState([]);
  const [activeTrailer, setActiveTrailer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    window.scrollTo(0, 0);
    async function fetchAll() {
      try {
        setLoading(true);
        const [detailRes, creditsRes, videosRes] = await Promise.all([
          getMovieDetails(id),
          getMovieCredits(id).catch(() => ({ data: { cast: [] } })),
          getMovieVideos(id).catch(() => ({ data: { results: [] } })),
        ]);
        setMovie(detailRes.data);
        setCast(creditsRes.data.cast || []);

        // Pick YouTube trailers / teasers, official first
        const vids = (videosRes.data.results || []).filter(
          v => v.site === 'YouTube' && (v.type === 'Trailer' || v.type === 'Teaser')
        );
        // Sort: official trailers first
        vids.sort((a, b) => {
          if (a.type === 'Trailer' && b.type !== 'Trailer') return -1;
          if (a.official && !b.official) return -1;
          return 0;
        });
        setTrailers(vids);
      } catch (err) {
        console.error('Failed to fetch movie details', err);
        setError('Failed to load movie details.');
      } finally {
        setLoading(false);
      }
    }
    fetchAll();
  }, [id]);

  if (loading) {
    return (
      <div className="details-loading-container">
        <div className="loading-spinner" />
        <p>Loading details…</p>
      </div>
    );
  }

  if (error || !movie) {
    return (
      <div className="details-error-container">
        <p>{error || 'Movie not found'}</p>
        <Link to="/" className="hero-btn primary-btn" style={{ marginTop: '20px' }}>
          <ArrowLeft size={16} /> Back to Home
        </Link>
      </div>
    );
  }

  const title = movie.title || movie.name || 'Untitled';
  const backdropUrl = movie.backdrop_path
    ? `https://image.tmdb.org/t/p/w1280${movie.backdrop_path}`
    : null;
  const posterUrl = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : null;
  const rating = movie.vote_average ? movie.vote_average.toFixed(1) : null;
  const year = (movie.release_date || '').slice(0, 4);
  const isSaved = watchlist.find(m => m.id === movie.id);
  const mainTrailer = trailers[0];

  return (
    <article className="page-container details-page">
      {/* Trailer Modal */}
      {activeTrailer && (
        <TrailerModal
          videoKey={activeTrailer.key}
          title={`${title} — ${activeTrailer.name}`}
          onClose={() => setActiveTrailer(null)}
        />
      )}

      {/* Backdrop */}
      <div className="details-backdrop-banner">
        {backdropUrl && <img src={backdropUrl} alt="" className="details-backdrop-img" />}
        <div className="details-backdrop-gradient" />
        <Link to="/" className="details-back-button">
          <ArrowLeft size={18} />
          <span>Back</span>
        </Link>

        {/* Play button overlay on backdrop */}
        {mainTrailer && (
          <button
            className="backdrop-play-btn"
            onClick={() => setActiveTrailer(mainTrailer)}
            aria-label="Play trailer"
          >
            <span className="backdrop-play-icon"><Play size={26} fill="currentColor" /></span>
            <span>Watch Trailer</span>
          </button>
        )}
      </div>

      {/* Poster + Info */}
      <div className="details-content-container">
        <div className="details-poster-wrapper">
          {posterUrl ? (
            <img src={posterUrl} alt={`${title} poster`} className="details-poster-img" />
          ) : (
            <div className="details-poster-placeholder"><ImageIcon size={48} /></div>
          )}
        </div>

        <div className="details-info-section">
          <div>
            <h1 className="details-title">{title}</h1>
            {movie.tagline && <p className="details-tagline">"{movie.tagline}"</p>}
          </div>

          <div className="details-meta-row">
            {rating && (
              <span className="details-meta-item highlight">
                <Star size={16} fill="var(--primary)" color="var(--primary)" />
                {rating} / 10
              </span>
            )}
            {year && (
              <span className="details-meta-item">
                <Calendar size={16} /> {year}
              </span>
            )}
            {movie.runtime ? (
              <span className="details-meta-item">
                <Clock size={16} /> {movie.runtime} min
              </span>
            ) : null}
          </div>

          {movie.genres?.length > 0 && (
            <div className="details-genres-list">
              {movie.genres.map(g => (
                <span key={g.id} className="genre-tag">{g.name}</span>
              ))}
            </div>
          )}

          {movie.overview && (
            <div className="details-overview-block">
              <h2 className="details-section-title">Overview</h2>
              <p className="details-overview-text">{movie.overview}</p>
            </div>
          )}

          {/* Action buttons */}
          <div className="details-action-block">
            {mainTrailer && (
              <button
                onClick={() => setActiveTrailer(mainTrailer)}
                className="hero-btn primary-btn"
              >
                <Play size={17} fill="currentColor" /> Watch Trailer
              </button>
            )}
            <button
              onClick={() => toggleWatchlist(movie)}
              className={`hero-btn secondary-btn ${isSaved ? 'in-watchlist' : ''}`}
            >
              <Heart size={17} fill={isSaved ? 'currentColor' : 'none'} />
              {isSaved ? 'In Watchlist' : 'Add to Watchlist'}
            </button>
          </div>
        </div>
      </div>

      {/* All Trailers / Teasers thumbnails */}
      {trailers.length > 0 && (
        <section className="details-cast-section" style={{ marginTop: 48 }}>
          <div className="details-section-header">
            <span className="section-indicator" />
            <h2 className="details-section-title">Trailers & Teasers</h2>
          </div>
          <div className="trailers-grid">
            {trailers.map(video => (
              <button
                key={video.id}
                className="trailer-thumb-btn"
                onClick={() => setActiveTrailer(video)}
                aria-label={`Play ${video.name}`}
              >
                <div className="trailer-thumb-wrapper">
                  <img
                    src={`https://img.youtube.com/vi/${video.key}/mqdefault.jpg`}
                    alt={video.name}
                    className="trailer-thumb-img"
                  />
                  <div className="trailer-thumb-overlay">
                    <span className="trailer-thumb-play"><Play size={28} fill="white" /></span>
                  </div>
                  <span className="trailer-type-badge">{video.type}</span>
                </div>
                <p className="trailer-thumb-title">{video.name}</p>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Cast */}
      {cast.length > 0 && (
        <section className="details-cast-section">
          <div className="details-section-header">
            <span className="section-indicator" />
            <h2 className="details-section-title">Top Cast</h2>
          </div>
          <div className="cast-scroll-container no-scrollbar">
            {cast.slice(0, 12).map(person => {
              const profileUrl = person.profile_path
                ? `https://image.tmdb.org/t/p/w185${person.profile_path}`
                : null;
              return (
                <div key={person.id} className="cast-card">
                  <div className="cast-photo-wrapper">
                    {profileUrl ? (
                      <img src={profileUrl} alt={person.name} className="cast-photo" loading="lazy" />
                    ) : (
                      <div className="cast-photo-placeholder"><ImageIcon size={22} /></div>
                    )}
                  </div>
                  <p className="cast-name">{person.name}</p>
                  {person.character && (
                    <p className="cast-character">{person.character}</p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </article>
  );
}
