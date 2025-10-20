import { Movie, GuessResult, MatchType } from '../types';

// MPAA rating hierarchy for comparison
const MPAA_ORDER = ['G', 'PG', 'PG-13', 'R', 'NC-17', 'NR'];

export function compareMovies(guess: Movie, target: Movie): GuessResult {
  // Helper to compare arrays with partial matching and return matching items
  const compareArraysDetailed = (arr1: string[], arr2: string[]): { match: MatchType; matches: string[] } => {
    if (arr1.length === 0 || arr2.length === 0) return { match: 'none', matches: [] };

    const matchingItems = arr1.filter(item => arr2.includes(item));
    const allMatch = arr1.every(item => arr2.includes(item)) &&
                     arr2.every(item => arr1.includes(item));

    if (allMatch) return { match: 'exact', matches: matchingItems };
    if (matchingItems.length > 0) return { match: 'partial', matches: matchingItems };
    return { match: 'none', matches: [] };
  };

  // Helper to compare score ranges (within 10 points = partial)
  const compareScores = (score1: number, score2: number): MatchType => {
    if (score1 === score2) return 'exact';
    if (Math.abs(score1 - score2) <= 10) return 'partial';
    return 'none';
  };

  // Determine year direction
  let yearDirection: 'higher' | 'lower' | 'exact';
  if (guess.releaseYear === target.releaseYear) {
    yearDirection = 'exact';
  } else if (guess.releaseYear < target.releaseYear) {
    yearDirection = 'higher';
  } else {
    yearDirection = 'lower';
  }

  // Determine MPAA rating direction
  let mpaaDirection: 'higher' | 'lower' | 'exact';
  const guessIndex = MPAA_ORDER.indexOf(guess.mpaaRating);
  const targetIndex = MPAA_ORDER.indexOf(target.mpaaRating);

  if (guess.mpaaRating === target.mpaaRating) {
    mpaaDirection = 'exact';
  } else if (guessIndex < targetIndex) {
    mpaaDirection = 'higher'; // Need a more restrictive rating
  } else {
    mpaaDirection = 'lower'; // Need a less restrictive rating
  }

  // Determine RT score direction
  let rtScoreDirection: 'higher' | 'lower' | 'exact';
  if (guess.rtScore === target.rtScore) {
    rtScoreDirection = 'exact';
  } else if (guess.rtScore < target.rtScore) {
    rtScoreDirection = 'higher';
  } else {
    rtScoreDirection = 'lower';
  }

  // Compare genres and actors
  const genresComparison = compareArraysDetailed(guess.genres, target.genres);
  const actorsComparison = compareArraysDetailed(guess.leadActors, target.leadActors);

  return {
    movie: guess,
    feedback: {
      mpaaRating: guess.mpaaRating === target.mpaaRating ? 'exact' : 'none',
      releaseYear: guess.releaseYear === target.releaseYear ? 'exact' : 'none',
      genres: genresComparison.match,
      leadActors: actorsComparison.match,
      director: guess.director === target.director ? 'exact' : 'none',
      rtScore: compareScores(guess.rtScore, target.rtScore),
    },
    yearDirection,
    mpaaDirection,
    rtScoreDirection,
    partialGenres: genresComparison.matches,
    partialActors: actorsComparison.matches,
  };
}

export function isWinningGuess(result: GuessResult): boolean {
  return Object.values(result.feedback).every(match => match === 'exact');
}
