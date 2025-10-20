import { GameType, GameFilter } from '../types';

// Common directors for the director game mode
const POPULAR_DIRECTORS = [
  'Steven Spielberg',
  'Christopher Nolan',
  'Martin Scorsese',
  'Quentin Tarantino',
  'James Cameron',
  'Ridley Scott',
  'Peter Jackson',
  'Francis Ford Coppola',
  'David Fincher',
  'Denis Villeneuve',
];

// Common actors for the actor game mode
const POPULAR_ACTORS = [
  'Tom Hanks',
  'Leonardo DiCaprio',
  'Robert De Niro',
  'Al Pacino',
  'Morgan Freeman',
  'Christian Bale',
  'Brad Pitt',
  'Denzel Washington',
  'Matt Damon',
  'Johnny Depp',
];

// Common genres for the genre game mode
const POPULAR_GENRES = [
  'Action',
  'Comedy',
  'Drama',
  'Sci-Fi',
  'Thriller',
  'Horror',
  'Romance',
  'Adventure',
  'Crime',
  'Fantasy',
];

/**
 * Generates a random filter based on the selected game type
 */
export function generateRandomFilter(gameType: GameType): GameFilter {
  switch (gameType) {
    case 'year': {
      // Generate a random year between 1980 and current year
      const currentYear = new Date().getFullYear();
      const minYear = 1980;
      const randomYear = Math.floor(Math.random() * (currentYear - minYear + 1)) + minYear;
      return { type: 'year', value: randomYear };
    }

    case 'director': {
      const randomDirector = POPULAR_DIRECTORS[Math.floor(Math.random() * POPULAR_DIRECTORS.length)];
      return { type: 'director', value: randomDirector };
    }

    case 'actor': {
      const randomActor = POPULAR_ACTORS[Math.floor(Math.random() * POPULAR_ACTORS.length)];
      return { type: 'actor', value: randomActor };
    }

    case 'genre': {
      const randomGenre = POPULAR_GENRES[Math.floor(Math.random() * POPULAR_GENRES.length)];
      return { type: 'genre', value: randomGenre };
    }

    default:
      // Fallback to year if unknown type
      const currentYear = new Date().getFullYear();
      return { type: 'year', value: currentYear };
  }
}

/**
 * Formats a filter for display to the user
 */
export function formatFilterForDisplay(filter: GameFilter): string {
  switch (filter.type) {
    case 'year':
      return `Movies from ${filter.value}`;
    case 'director':
      return `Movies directed by ${filter.value}`;
    case 'actor':
      return `Movies starring ${filter.value}`;
    case 'genre':
      return `${filter.value} movies`;
    default:
      return `${filter.type}: ${filter.value}`;
  }
}
