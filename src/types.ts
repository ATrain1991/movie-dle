export interface Movie {
  id: number;
  title: string;
  mpaaRating: string; // G, PG, PG-13, R, NC-17, NR
  releaseYear: number;
  genres: string[]; // Array of genres
  leadActors: string[]; // Array of lead actors
  director: string;
  rtScore: number; // 0-100
}

export interface GuessResult {
  movie: Movie;
  feedback: {
    mpaaRating: MatchType;
    releaseYear: MatchType;
    genres: MatchType;
    leadActors: MatchType;
    director: MatchType;
    rtScore: MatchType;
  };
  yearDirection?: 'higher' | 'lower' | 'exact';
  mpaaDirection?: 'higher' | 'lower' | 'exact';
  rtScoreDirection?: 'higher' | 'lower' | 'exact';
  partialGenres?: string[]; // Genres that match
  partialActors?: string[]; // Actors that match
}

export type MatchType = 'exact' | 'partial' | 'none';

export type GameStatus = 'playing' | 'won' | 'lost';

export type GameType = 'director' | 'actor' | 'year' | 'genre';

// Export the available game types as a const array for iteration
export const GAME_TYPES: readonly GameType[] = ['director', 'actor', 'year', 'genre'] as const;

export interface GameFilter {
  type: GameType;
  value: string | number;
}

export type GamePhase = 'selecting' | 'loading' | 'playing' | 'won' | 'lost';