import { useState, useEffect } from 'react';
import { Movie, GuessResult, GameType, GameFilter, GamePhase } from './types';
import { fetchMoviesByFilter, getRandomMovie } from './services/omdbApi';
import { compareMovies, isWinningGuess } from './utils/gameLogic';
import { SearchInput } from './components/SearchInput';
import { GameBoard } from './components/GameBoard';
import { HowToPlay } from './components/HowToPlay';
import { GameTypeSelection } from './components/GameTypeSelection';
import { generateRandomFilter, formatFilterForDisplay } from './utils/filterGenerator';

const MAX_GUESSES = 6;

function App() {
  const [gamePhase, setGamePhase] = useState<GamePhase>('selecting');
  const [currentFilter, setCurrentFilter] = useState<GameFilter | null>(null);
  const [movies, setMovies] = useState<Movie[]>([]);
  const [targetMovie, setTargetMovie] = useState<Movie | null>(null);
  const [guesses, setGuesses] = useState<GuessResult[]>([]);
  const [showHowToPlay, setShowHowToPlay] = useState(false);
  const [guessedMovieIds, setGuessedMovieIds] = useState<Set<number>>(new Set());
  const [error, setError] = useState<string | null>(null);

  // Handle game type selection
  const handleGameTypeSelection = async (gameType: GameType) => {
    setGamePhase('loading');
    setError(null);

    try {
      // Generate a random filter based on the game type
      const filter = generateRandomFilter(gameType);
      setCurrentFilter(filter);

      console.log('Fetching movies with filter:', filter);

      // Fetch movies matching the filter
      const fetchedMovies = await fetchMoviesByFilter(filter);

      if (fetchedMovies.length === 0) {
        setError(`No movies found for ${formatFilterForDisplay(filter)}. Please try again.`);
        setGamePhase('selecting');
        return;
      }

      console.log(`Loaded ${fetchedMovies.length} movies`);

      // Set up the game
      setMovies(fetchedMovies);
      setTargetMovie(getRandomMovie(fetchedMovies));
      setGuesses([]);
      setGuessedMovieIds(new Set());
      setGamePhase('playing');
    } catch (err) {
      setError('Failed to load movies. Please try again.');
      console.error('Error loading movies:', err);
      setGamePhase('selecting');
    }
  };

  // Check win/loss conditions
  useEffect(() => {
    if (gamePhase !== 'playing') return;

    if (guesses.length > 0 && isWinningGuess(guesses[guesses.length - 1])) {
      setGamePhase('won');
    } else if (guesses.length >= MAX_GUESSES) {
      setGamePhase('lost');
    }
  }, [guesses, gamePhase]);

  const handleGuess = (movie: Movie) => {
    if (gamePhase !== 'playing' || guessedMovieIds.has(movie.id) || !targetMovie) {
      return;
    }

    const result = compareMovies(movie, targetMovie);
    setGuesses([...guesses, result]);
    setGuessedMovieIds(new Set([...guessedMovieIds, movie.id]));
  };

  const handleReset = () => {
    setGamePhase('selecting');
    setCurrentFilter(null);
    setMovies([]);
    setTargetMovie(null);
    setGuesses([]);
    setGuessedMovieIds(new Set());
    setError(null);
  };

  const availableMovies = movies.filter(movie => !guessedMovieIds.has(movie.id));

  // Game type selection phase
  if (gamePhase === 'selecting') {
    return (
      <>
        <GameTypeSelection onSelectGameType={handleGameTypeSelection} />
        {error && (
          <div className="fixed bottom-4 right-4 bg-red-100 border border-red-400 text-red-700 px-6 py-4 rounded-lg max-w-md shadow-lg">
            <p className="font-semibold">Error</p>
            <p className="text-sm">{error}</p>
          </div>
        )}
      </>
    );
  }

  // Loading state
  if (gamePhase === 'loading') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-700">Loading movies...</p>
          {currentFilter && (
            <p className="text-gray-500 mt-2">{formatFilterForDisplay(currentFilter)}</p>
          )}
        </div>
      </div>
    );
  }

  // Playing/Won/Lost phases
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-2">
            Movie-dle
          </h1>
          {currentFilter && (
            <p className="text-xl text-blue-600 font-semibold mb-2">
              {formatFilterForDisplay(currentFilter)}
            </p>
          )}
          <p className="text-gray-600 text-lg">
            Guess the movie in {MAX_GUESSES} tries!
          </p>
          <button
            onClick={() => setShowHowToPlay(true)}
            className="mt-3 text-blue-600 hover:text-blue-800 underline font-semibold"
          >
            How to Play
          </button>
        </header>

        {/* Game Status */}
        <div className="flex justify-center mb-6">
          <div className="bg-white rounded-lg shadow-md px-6 py-3">
            <span className="text-gray-700 font-semibold">
              Guesses: {guesses.length} / {MAX_GUESSES}
            </span>
          </div>
        </div>

        {/* Search Input */}
        {gamePhase === 'playing' && (
          <div className="flex justify-center mb-8">
            <SearchInput
              movies={availableMovies}
              onSelectMovie={handleGuess}
              disabled={gamePhase !== 'playing'}
            />
          </div>
        )}

        {/* Win/Loss Message */}
        {(gamePhase === 'won' || gamePhase === 'lost') && (
          <div className="flex justify-center mb-8">
            <div
              className={`${
                gamePhase === 'won' ? 'bg-green-500' : 'bg-red-500'
              } text-white rounded-lg shadow-lg px-8 py-6 text-center max-w-md`}
            >
              <h2 className="text-3xl font-bold mb-2">
                {gamePhase === 'won' ? 'Congratulations!' : 'Game Over'}
              </h2>
              <p className="text-lg mb-4">
                {gamePhase === 'won'
                  ? `You guessed the movie in ${guesses.length} ${
                      guesses.length === 1 ? 'try' : 'tries'
                    }!`
                  : `The movie was: ${targetMovie?.title}`}
              </p>
              {gamePhase === 'lost' && targetMovie && (
                <div className="text-sm mb-4 bg-white bg-opacity-20 rounded p-3">
                  <p className="font-semibold">{targetMovie.title} ({targetMovie.releaseYear})</p>
                  <p>Directed by {targetMovie.director}</p>
                </div>
              )}
              <button
                onClick={handleReset}
                className="bg-white text-gray-800 font-bold py-3 px-6 rounded-lg hover:bg-gray-100 transition-colors"
              >
                Play Again
              </button>
            </div>
          </div>
        )}

        {/* Game Board */}
        <div className="flex justify-center">
          <GameBoard guesses={guesses} />
        </div>

        {/* How to Play Modal */}
        <HowToPlay
          isOpen={showHowToPlay}
          onClose={() => setShowHowToPlay(false)}
        />
      </div>
    </div>
  );
}

export default App;
