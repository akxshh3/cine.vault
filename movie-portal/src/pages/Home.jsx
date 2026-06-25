import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  getPopularMovies,
  getNowPlayingMovies,
  getTopRatedMovies,
  getUpcomingMovies,
  searchMovies,
  discoverMovies,
} from '../api/tmdb';
import MovieHero from '../components/MovieHero';
import MovieRow from '../components/MovieRow';
import MovieCard from '../components/MovieCard';
import FilterPanel from '../components/FilterPanel';

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [nowPlaying, setNowPlaying] = useState([]);
  const [popular, setPopular] = useState([]);
  const [topRated, setTopRated] = useState([]);
  const [upcoming, setUpcoming] = useState([]);
  const [heroMovie, setHeroMovie] = useState(null);
  const [searchResults, setSearchResults] = useState([]);
  const [filterResults, setFilterResults] = useState([]);
  const [loading, setLoading] = useState(true);

  const searchQuery = searchParams.get('q') || '';
  const genreId = searchParams.get('genre') || '';
  const releaseYear = searchParams.get('year') || '';

  // Load all sections on first render (no filters/search active)
  useEffect(() => {
    if (!searchQuery && !genreId && !releaseYear) {
      loadAllSections();
    }
  }, []);

  // Handle search
  const handleSearch = useCallback(async () => {
    if (!searchQuery) return;
    setLoading(true);
    try {
      const { data } = await searchMovies(searchQuery);
      setSearchResults(data.results || []);
    } catch (err) {
      console.error('Search failed', err);
    } finally {
      setLoading(false);
    }
  }, [searchQuery]);

  // Handle filters
  const handleFilter = useCallback(async () => {
    if (!genreId && !releaseYear) return;
    setLoading(true);
    try {
      const { data } = await discoverMovies(genreId, releaseYear);
      setFilterResults(data.results || []);
    } catch (err) {
      console.error('Filter failed', err);
    } finally {
      setLoading(false);
    }
  }, [genreId, releaseYear]);

  useEffect(() => {
    if (searchQuery) {
      handleSearch();
    } else if (genreId || releaseYear) {
      handleFilter();
    } else {
      loadAllSections();
    }
  }, [searchQuery, genreId, releaseYear]);

  async function loadAllSections() {
    setLoading(true);
    try {
      const [nowRes, popRes, topRes, upRes] = await Promise.all([
        getNowPlayingMovies(),
        getPopularMovies(),
        getTopRatedMovies(),
        getUpcomingMovies(),
      ]);
      setNowPlaying(nowRes.data.results || []);
      setPopular(popRes.data.results || []);
      setTopRated(topRes.data.results || []);
      setUpcoming(upRes.data.results || []);
      // Use first now playing movie as hero
      if (nowRes.data.results && nowRes.data.results.length > 0) {
        setHeroMovie(nowRes.data.results[0]);
      }
    } catch (err) {
      console.error('Failed to load sections', err);
    } finally {
      setLoading(false);
    }
  }

  const onFilter = (genre, year) => {
    const params = {};
    if (genre) params.genre = genre;
    if (year) params.year = year;
    setSearchParams(params);
  };

  const isFiltered = searchQuery || genreId || releaseYear;

  let filteredTitle = 'Results';
  if (searchQuery) filteredTitle = `Search results for "${searchQuery}"`;
  else if (genreId || releaseYear) filteredTitle = 'Filtered Movies';

  return (
    <div className="home-page">
      {/* Hero – only on main landing */}
      {!isFiltered && heroMovie && <MovieHero movie={heroMovie} />}

      {/* Filter panel always visible */}
      <FilterPanel onFilter={onFilter} activeGenre={genreId} activeYear={releaseYear} />

      {loading ? (
        <div className="home-loading">
          <div className="loading-spinner" />
          <p>Loading movies…</p>
        </div>
      ) : isFiltered ? (
        /* ── Search / Filter flat grid ── */
        <div className="home-section">
          <div className="section-heading-row">
            <span className="section-bar" />
            <h2 className="section-heading">{filteredTitle}</h2>
          </div>
          {(searchQuery ? searchResults : filterResults).length === 0 ? (
            <p className="empty-state">No movies found.</p>
          ) : (
            <div className="movie-grid">
              {(searchQuery ? searchResults : filterResults).map(m => (
                <MovieCard key={m.id} movie={m} />
              ))}
            </div>
          )}
        </div>
      ) : (
        /* ── Default multi-section layout ── */
        <div className="home-sections">
          <MovieRow title="Now Playing" movies={nowPlaying} ranked />
          <MovieRow title="Popular" movies={popular} />
          <MovieRow title="Top Rated" movies={topRated} />
          <MovieRow title="Upcoming" movies={upcoming} />
        </div>
      )}
    </div>
  );
}