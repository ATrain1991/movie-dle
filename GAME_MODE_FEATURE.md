# Game Mode Feature Implementation

This document describes the new game mode selection feature added to Movie-dle.

## Overview

The app now starts with a game mode selection screen where users choose how they want to play:
1. **Director Mode**: Guess movies by a specific director
2. **Actor Mode**: Guess movies starring a specific actor
3. **Year Mode**: Guess movies from a specific year
4. **Genre Mode**: Guess movies from a specific genre

## Game Flow

### 1. Mode Selection Phase
- User sees 4 game mode options with icons and descriptions
- User clicks on a mode to start

### 2. Loading Phase
- App generates a random filter based on the selected mode:
  - **Year**: Random year between 1980 and current year
  - **Director**: Random popular director (Spielberg, Nolan, Scorsese, etc.)
  - **Actor**: Random popular actor (Tom Hanks, DiCaprio, etc.)
  - **Genre**: Random genre (Action, Drama, Sci-Fi, etc.)
- App fetches movies from OMDB API matching the filter
- Shows loading spinner with the filter criteria

### 3. Playing Phase
- Shows the filter criteria at the top (e.g., "Movies from 1994")
- User guesses movies from the filtered set
- Same guessing mechanics as before (6 tries, color-coded feedback)

### 4. End Phase (Won/Lost)
- Shows win/loss message
- "Play Again" button returns to mode selection

## New Files Created

### [src/utils/filterGenerator.ts](src/utils/filterGenerator.ts)
Generates random filters based on game type:
- `generateRandomFilter(gameType)`: Creates a random filter
- `formatFilterForDisplay(filter)`: Formats filter for UI display
- Contains lists of popular directors, actors, and genres

### [src/components/GameTypeSelection.tsx](src/components/GameTypeSelection.tsx)
The mode selection screen component:
- Displays 4 mode options in a grid
- Full-screen centered layout
- Calls parent handler when user selects a mode

### [src/components/GameTypeOption.tsx](src/components/GameTypeOption.tsx)
Individual mode option button:
- Icon, title, and description for each mode
- Hover effects and animations
- Reusable component for all 4 modes

## Modified Files

### [src/types.ts](src/types.ts)
Added new types:
- `GameType`: Union type for the 4 game modes
- `GAME_TYPES`: Const array of game types for iteration
- `GameFilter`: Interface for filter data (type + value)
- `GamePhase`: Union type for game states (selecting, loading, playing, won, lost)

### [src/services/omdbApi.ts](src/services/omdbApi.ts)
Added filtered search functionality:
- `fetchMoviesByFilter(filter)`: Fetches movies matching a filter
- Searches OMDB API based on filter type
- Post-filters results to ensure accurate matching
- Returns up to 25 movies matching the criteria

### [src/App.tsx](src/App.tsx)
Complete rewrite to support multi-phase flow:
- Added `gamePhase` state to track current phase
- Added `currentFilter` state to store active filter
- Removed hardcoded movie loading on mount
- Added `handleGameTypeSelection()` to process mode selection
- Conditional rendering based on game phase
- Shows filter criteria in the game header

## User Experience

### Before
1. App loads → Fetch 25 hardcoded popular movies → Start guessing

### After
1. **Select Mode** → Choose Director/Actor/Year/Genre
2. **Loading** → Random filter generated, movies fetched from OMDB
3. **Play** → Guess movies from the filtered set
4. **End** → Play again returns to mode selection

## API Usage

The OMDB API is now used more extensively:
- **Year mode**: Searches with `y` parameter + keyword
- **Director/Actor/Genre modes**: Searches by name, then filters results
- Fetches full details for up to 25 movies per game

### Note on API Limitations
The free OMDB tier has 1,000 requests/day. Each game makes:
- 1 search request
- Up to 25 detail requests
- **Total: ~26 requests per game**

With this usage, you can play approximately 38 games per day on the free tier.

## Future Enhancements

Potential improvements:
1. **Let users choose the filter**: Select specific year/director/actor/genre
2. **Difficulty levels**: More/fewer movies in the pool
3. **Caching**: Store fetched movies to reduce API calls
4. **Multiple rounds**: Play multiple games in sequence
5. **Leaderboards**: Track scores across different modes
6. **Custom lists**: Import custom movie lists
7. **Trending movies**: Fetch currently popular movies from TMDB

## Testing

To test the new feature:
1. Make sure you have a valid OMDB API key in `.env`
2. Run `npm run dev`
3. Click on each game mode to test different filters
4. Verify movies are correctly filtered
5. Complete a game and click "Play Again" to return to mode selection

## Technical Notes

- Filter generation is deterministic but randomized
- OMDB search results vary based on keyword (for year mode)
- Some filters may return fewer than 25 movies
- Error handling shows error toast if no movies found
- All filter logic is centralized in `filterGenerator.ts`
- API logic is in `omdbApi.ts` with clear separation of concerns
