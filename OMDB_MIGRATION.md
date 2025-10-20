# OMDB API Migration Guide

This document outlines the changes made to migrate Movie-dle from a hardcoded movie list to using the OMDB API.

## Changes Made

### 1. Dependencies Added
- **axios**: HTTP client for making API requests to OMDB

### 2. New Files Created

#### `.env` and `.env.example`
Environment configuration files for storing the OMDB API key securely.

```bash
VITE_OMDB_API_KEY=your_api_key_here
```

#### `src/services/omdbApi.ts`
New service module that handles all OMDB API interactions:
- `fetchMovieById(imdbId)`: Fetches a single movie by its IMDb ID
- `fetchPopularMovies()`: Fetches a curated list of 25 popular movies
- `searchMovies(query)`: Searches for movies by title (for future use)
- `getRandomMovie(movies)`: Selects a random movie from the provided list
- Helper functions to convert OMDB API responses to the app's Movie type

### 3. Modified Files

#### `src/App.tsx`
- Added state for loading (`isLoading`) and error handling (`error`)
- Added state to store fetched movies (`movies`)
- Changed `targetMovie` to be nullable initially
- Added `useEffect` hook to fetch movies on component mount
- Updated `handleReset` to work with the movies state
- Added loading and error UI states
- Updated null safety checks for `targetMovie`

#### `README.md`
- Updated prerequisites to include OMDB API key requirement
- Updated installation instructions with API key setup steps
- Updated features to mention OMDB API integration
- Updated tech stack to include Axios and OMDB API
- Updated project structure to include services folder

#### `.gitignore`
- Added `.env` to prevent committing API keys

### 4. Files Deprecated (but kept for reference)

#### `src/data/movies.ts`
The hardcoded movie list is no longer used by the app but remains in the codebase. The same 25 movies are now fetched from OMDB using their IMDb IDs.

## How It Works

1. **App Initialization**: When the app loads, it calls `fetchPopularMovies()`
2. **API Calls**: The service fetches 25 popular movies from OMDB using predefined IMDb IDs
3. **Data Transformation**: OMDB responses are converted to match the app's Movie interface
4. **Game Flow**: The rest of the game logic remains unchanged - it works with the same Movie type

## Popular Movies List

The app fetches these 25 popular movies by their IMDb IDs:
- The Shawshank Redemption
- The Godfather
- The Dark Knight
- Pulp Fiction
- Forrest Gump
- Inception
- The Matrix
- Goodfellas
- The Lord of the Rings: The Return of the King
- Star Wars: Episode V - The Empire Strikes Back
- Interstellar
- Parasite
- The Silence of the Lambs
- Saving Private Ryan
- The Green Mile
- Spirited Away
- The Lion King
- Gladiator
- The Departed
- Avengers: Endgame
- Toy Story
- Jurassic Park
- Titanic
- Back to the Future
- Schindler's List

## Getting Your API Key

1. Visit [omdbapi.com](http://www.omdbapi.com/apikey.aspx)
2. Select the FREE tier (1,000 daily requests)
3. Enter your email
4. Check your email for the activation link
5. Activate your API key
6. Copy the key to your `.env` file

## API Limitations

- **Free Tier**: 1,000 requests per day
- **Rate Limiting**: Be mindful of the request limit
- **Caching**: Consider implementing caching if you expand the movie list

## Future Enhancements

Potential improvements now that OMDB API is integrated:

1. **Dynamic Search**: Use the `searchMovies()` function to let users search any movie
2. **Expanded Movie Pool**: Fetch more movies or different categories
3. **Daily Challenge**: Fetch a specific movie each day
4. **Difficulty Levels**: Different movie pools for easy/medium/hard
5. **Caching**: Store fetched movies in localStorage to reduce API calls

## Troubleshooting

### Movies Not Loading
- Check that your API key is correct in `.env`
- Ensure the file is named exactly `.env` (not `.env.txt`)
- Restart the dev server after changing `.env`
- Check the browser console for error messages

### API Key Not Working
- Make sure you activated the key via the email link
- Check if you've exceeded the daily limit (1,000 requests)
- Verify the key has no extra spaces or characters

### TypeScript Errors
- Run `npm run build` to check for type errors
- The Movie type should match between API responses and app usage
