import axios from 'axios';

// Using TMDB API as it provides comprehensive movie and TV show data
// This is similar to what Disney+ Hotstar would use
const API_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = 'cde3a924f472cb97b4edadf179e6fcdb'; // Public demo key

const api = axios.create({
  baseURL: API_BASE_URL,
  params: {
    api_key: API_KEY,
    language: 'en-US',
  },
});

// Fetch genres for movies and TV shows
export const fetchGenres = async () => {
  try {
    const [movieGenresRes, tvGenresRes] = await Promise.all([
      api.get('/genre/movie/list'),
      api.get('/genre/tv/list')
    ]);
    // Merge and deduplicate genres by id
    const allGenres = [...movieGenresRes.data.genres, ...tvGenresRes.data.genres];
    const uniqueGenres = Array.from(new Map(allGenres.map(g => [g.id, g])).values());
    return uniqueGenres;
  } catch (error) {
    console.error('Error fetching genres:', error);
    throw new Error('Failed to fetch genres');
  }
};

// Fetch popular movies and TV shows (similar to Disney+ Hotstar trending content)
export const fetchMovies = async () => {
  try {
    const [moviesResponse, tvShowsResponse] = await Promise.all([
      api.get('/movie/popular'),
      api.get('/tv/popular')
    ]);

    const movies = moviesResponse.data.results.map(movie => ({
      ...movie,
      media_type: 'movie'
    }));

    const tvShows = tvShowsResponse.data.results.map(show => ({
      ...show,
      media_type: 'tv'
    }));

    // Combine and shuffle results for variety
    const combinedResults = [...movies, ...tvShows];
    return shuffleArray(combinedResults).slice(0, 20);
  } catch (error) {
    console.error('Error fetching movies:', error);
    throw new Error('Failed to fetch movies');
  }
};

// Search for movies and TV shows
export const searchMovies = async (query) => {
  try {
    const [moviesResponse, tvShowsResponse] = await Promise.all([
      api.get('/search/movie', {
        params: { query }
      }),
      api.get('/search/tv', {
        params: { query }
      })
    ]);

    const movies = moviesResponse.data.results.map(movie => ({
      ...movie,
      media_type: 'movie'
    }));

    const tvShows = tvShowsResponse.data.results.map(show => ({
      ...show,
      media_type: 'tv'
    }));

    // Combine results and sort by popularity
    const combinedResults = [...movies, ...tvShows];
    return combinedResults.sort((a, b) => b.popularity - a.popularity);
  } catch (error) {
    console.error('Error searching movies:', error);
    throw new Error('Failed to search movies');
  }
};

// Fetch trending content (daily)
export const fetchTrending = async () => {
  try {
    const response = await api.get('/trending/all/day');
    return response.data.results;
  } catch (error) {
    console.error('Error fetching trending:', error);
    throw new Error('Failed to fetch trending content');
  }
};

// Fetch movies by genre
export const fetchMoviesByGenre = async (genreId) => {
  try {
    const response = await api.get('/discover/movie', {
      params: {
        with_genres: genreId,
        sort_by: 'popularity.desc'
      }
    });
    return response.data.results.map(movie => ({
      ...movie,
      media_type: 'movie'
    }));
  } catch (error) {
    console.error('Error fetching movies by genre:', error);
    throw new Error('Failed to fetch movies by genre');
  }
};

// Fetch TV shows by genre
export const fetchTVShowsByGenre = async (genreId) => {
  try {
    const response = await api.get('/discover/tv', {
      params: {
        with_genres: genreId,
        sort_by: 'popularity.desc'
      }
    });
    return response.data.results.map(show => ({
      ...show,
      media_type: 'tv'
    }));
  } catch (error) {
    console.error('Error fetching TV shows by genre:', error);
    throw new Error('Failed to fetch TV shows by genre');
  }
};

// Utility function to shuffle array
const shuffleArray = (array) => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

// Get movie details
export const getMovieDetails = async (movieId, mediaType = 'movie') => {
  try {
    const response = await api.get(`/${mediaType}/${movieId}`, {
      params: {
        append_to_response: 'credits,videos,similar'
      }
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching movie details:', error);
    throw new Error('Failed to fetch movie details');
  }
}; 