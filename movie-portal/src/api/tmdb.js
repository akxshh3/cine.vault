import axios from "axios";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

export const tmdbApi = axios.create({
    baseURL : BASE_URL,
    params: {
        api_key: API_KEY,
    },
});

export const getPopularMovies = () => tmdbApi.get("/movie/popular");
export const getNowPlayingMovies = () => tmdbApi.get("/movie/now_playing");
export const getTopRatedMovies = () => tmdbApi.get("/movie/top_rated");
export const getUpcomingMovies = () => tmdbApi.get("/movie/upcoming");
export const searchMovies = (query) => tmdbApi.get('/search/movie', { params: {query}});
export const discoverMovies = (genreId, year) => tmdbApi.get('/discover/movie', { params: { with_genres: genreId, primary_release_year: year}});
export const getMovieDetails = (id) => tmdbApi.get(`/movie/${id}`);
export const getMovieCredits = (id) => tmdbApi.get(`/movie/${id}/credits`);
export const getMovieVideos = (id) => tmdbApi.get(`/movie/${id}/videos`);