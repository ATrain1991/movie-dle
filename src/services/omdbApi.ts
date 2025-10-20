import axios from 'axios';
import { Movie, GameFilter } from '../types';

const OMDB_BASE_URL = 'https://www.omdbapi.com/';
const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

interface OmdbMovie {
  imdbID: string;
  Title: string;
  Year: string;
  Rated: string;
  Genre: string;
  Director: string;
  Actors: string;
  Ratings: Array<{ Source: string; Value: string }>;
}

// Popular movie IMDb IDs to fetch from OMDB
const popularMovieIds = [
  'tt0111161', // The Shawshank Redemption
  'tt0068646', // The Godfather
  'tt0468569', // The Dark Knight
  'tt0109830', // Pulp Fiction
  'tt0110912', // Forrest Gump
  'tt1375666', // Inception
  'tt0133093', // The Matrix
  'tt0099685', // Goodfellas
  'tt0167260', // The Lord of the Rings: The Return of the King
  'tt0080684', // Star Wars: Episode V - The Empire Strikes Back
  'tt0816692', // Interstellar
  'tt6751668', // Parasite
  'tt0102926', // The Silence of the Lambs
  'tt0120815', // Saving Private Ryan
  'tt0120689', // The Green Mile
  'tt0245429', // Spirited Away
  'tt0110357', // The Lion King
  'tt0172495', // Gladiator
  'tt0407887', // The Departed
  'tt4154796', // Avengers: Endgame
  'tt0114709', // Toy Story
  'tt0107290', // Jurassic Park
  'tt0120338', // Titanic
  'tt0088763', // Back to the Future
  'tt0108052', // Schindler's List
];

function parseRottenTomatoesScore(ratings: Array<{ Source: string; Value: string }>): number {
  const rtRating = ratings.find(r => r.Source === 'Rotten Tomatoes');
  if (!rtRating) return 0;
  return parseInt(rtRating.Value.replace('%', ''));
}

function convertOmdbToMovie(omdbMovie: OmdbMovie, id: number): Movie {
  // Extract first two lead actors
  const actorsArray = omdbMovie.Actors.split(', ').slice(0, 2);

  // Extract genres
  const genresArray = omdbMovie.Genre.split(', ');

  // Parse Rotten Tomatoes score
  const rtScore = parseRottenTomatoesScore(omdbMovie.Ratings);

  return {
    id,
    title: omdbMovie.Title,
    mpaaRating: omdbMovie.Rated === 'N/A' ? 'NR' : omdbMovie.Rated,
    releaseYear: parseInt(omdbMovie.Year.split('–')[0]), // Handle multi-year formats
    genres: genresArray,
    leadActors: actorsArray,
    director: omdbMovie.Director,
    rtScore: rtScore,
  };
}

export async function fetchMovieById(imdbId: string): Promise<OmdbMovie | null> {
  try {
    const response = await axios.get(OMDB_BASE_URL, {
      params: {
        apikey: API_KEY,
        i: imdbId,
        plot: 'short',
      },
    });

    if (response.data.Response === 'True') {
      return response.data;
    }
    return null;
  } catch (error) {
    console.error('Error fetching movie from OMDB:', error);
    return null;
  }
}

export async function fetchPopularMovies(): Promise<Movie[]> {
  try {
    const moviePromises = popularMovieIds.map(id => fetchMovieById(id));
    const omdbMovies = await Promise.all(moviePromises);

    const movies: Movie[] = [];
    omdbMovies.forEach((omdbMovie, index) => {
      if (omdbMovie && !isAllowedRating(omdbMovie.Rated) && parseRottenTomatoesScore(omdbMovie.Ratings)  > 0) {
        movies.push(convertOmdbToMovie(omdbMovie, index + 1));
      }
    });

    return movies;
  } catch (error) {
    console.error('Error fetching popular movies:', error);
    return [];
  }
}

export async function searchMovies(query: string): Promise<Movie[]> {
  if (!query || query.length < 2) return [];

  try {
    const response = await axios.get(OMDB_BASE_URL, {
      params: {
        apikey: API_KEY,
        s: query,
        type: 'movie',
      },
    });

    if (response.data.Response === 'True' && response.data.Search) {
      // Fetch full details for each movie in the search results
      const movieDetailsPromises = response.data.Search.slice(0, 10).map(
        (result: { imdbID: string }) => fetchMovieById(result.imdbID)
      );

      const detailedMovies = await Promise.all(movieDetailsPromises);

      const movies: Movie[] = [];
      detailedMovies.forEach((omdbMovie, index) => {
        if (omdbMovie) {
          movies.push(convertOmdbToMovie(omdbMovie, Date.now() + index));
        }
      });

      return movies;
    }

    return [];
  } catch (error) {
    console.error('Error searching movies:', error);
    return [];
  }
}

export function getRandomMovie(movies: Movie[]): Movie {
  const randomIndex = Math.floor(Math.random() * movies.length);
  return movies[randomIndex];
}

// Define allowed ratings as a type
type AllowedRating = "G" | "PG" | "PG-13" | "R";

// Type guard function to validate ratings
function isAllowedRating(rating: string): rating is AllowedRating {
    return ["G", "PG", "PG-13", "R"].includes(rating);
}

/**
 * Fetches movies based on a filter (year, director, actor, or genre)
 * Uses OMDB search API to find movies matching the criteria
 */
export async function fetchMoviesByFilter(filter: GameFilter): Promise<Movie[]> {
  try {
    let searchResults: any[] = [];

    switch (filter.type) {
      case 'year': {
        // Search for popular movies from that year
        // We'll search for common keywords and filter by year
        const keywords = ['the', 'a', 'love', 'man', 'life', 'night', 'day', 'war'];
        const keyword = keywords[Math.floor(Math.random() * keywords.length)];

        const response = await axios.get(OMDB_BASE_URL, {
          params: {
            apikey: API_KEY,
            s: keyword,
            type: 'movie',
            y: filter.value,
          },
        });

        if (response.data.Response === 'True' && response.data.Search) {
          searchResults = response.data.Search;
        }
        break;
      }

      case 'director':
      case 'actor':
      case 'genre': {
        // For director, actor, and genre, we search by the value
        const response = await axios.get(OMDB_BASE_URL, {
          params: {
            apikey: API_KEY,
            s: String(filter.value),
            type: 'movie',
          },
        });

        if (response.data.Response === 'True' && response.data.Search) {
          searchResults = response.data.Search;
        }
        break;
      }
    }

    if (searchResults.length === 0) {
      console.warn('No movies found for filter:', filter);
      return [];
    }

    // Fetch full details for the movies
    // Limit to 25 movies to avoid too many API calls
    const movieDetailsPromises = searchResults
      .slice(0, 25)
      .map((result: { imdbID: string }) => fetchMovieById(result.imdbID));

    const detailedMovies = await Promise.all(movieDetailsPromises);

    // Convert to Movie objects and filter based on the criteria
    const movies: Movie[] = [];
    detailedMovies.forEach((omdbMovie, index) => {
      if (!omdbMovie) return;

      const movie = convertOmdbToMovie(omdbMovie, Date.now() + index);

      // Additional filtering to ensure the movie matches the criteria
      let matches = true;

      switch (filter.type) {
        case 'year':
          matches = movie.releaseYear === filter.value;
          break;
        case 'director':
          matches = movie.director.toLowerCase().includes(String(filter.value).toLowerCase());
          break;
        case 'actor':
          matches = movie.leadActors.some(actor =>
            actor.toLowerCase().includes(String(filter.value).toLowerCase())
          );
          break;
        case 'genre':
          matches = movie.genres.some(genre =>
            genre.toLowerCase().includes(String(filter.value).toLowerCase())
          );
          break;
      }

      if (matches) {
        movies.push(movie);
      }
    });

    console.log(`Found ${movies.length} movies matching filter:`, filter);
    return movies;
  } catch (error) {
    console.error('Error fetching movies by filter:', error);
    return [];
  }
}
