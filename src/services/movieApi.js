import axios from "axios";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE_URL = "https://api.themoviedb.org/3";

const api = axios.create({
  baseURL: BASE_URL,
  params: { api_key: API_KEY, language: "en-US" },
});

export const getTrendingMovies = async () => {
  const response = await api.get("/trending/movie/week");
  return response.data;
};

export const getPopularMovies = async () => {
  const response = await api.get("/movie/popular");
  return response.data;
};

export const getTopRatedMovies = async () => {
  const response = await api.get("/movie/top_rated");
  return response.data;
};

export const getUpcomingMovies = async () => {
  const response = await api.get("/movie/upcoming");
  return response.data;
};

export const getNowPlayingMovies = async () => {
  const response = await api.get("/movie/now_playing");
  return response.data;
};

export const getPopularTVShows = async () => {
  const response = await api.get("/tv/popular");
  return response.data;
};

export const searchMovies = async (query) => {
  const response = await api.get("/search/movie", { params: { query } });
  return response.data;
};

export const getMovieDetails = async (id) => {
  const response = await api.get(`/movie/${id}`);
  return response.data;
};

export const getMovieCredits = async (id) => {
  const response = await api.get(`/movie/${id}/credits`);
  return response.data;
};

export const getMovieVideos = async (id) => {
  const response = await api.get(`/movie/${id}/videos`);
  return response.data;
};

export const getImageUrl = (path, size = "w500") => {
  if (!path) return null;
  return `https://image.tmdb.org/t/p/${size}${path}`;
};