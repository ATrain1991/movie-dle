# Movie-dle Code Explanation for C# Developers

This guide explains how the Movie-dle codebase works, tailored for developers with C# experience who are new to TypeScript and React.

---

## Table of Contents
1. [TypeScript Basics (For C# Devs)](#typescript-basics-for-c-devs)
2. [React Fundamentals](#react-fundamentals)
3. [Project Architecture](#project-architecture)
4. [Code Walkthrough](#code-walkthrough)

---

## TypeScript Basics (For C# Devs)

### Key Similarities to C#
- **Static typing**: Like C#, TypeScript has compile-time type checking
- **Interfaces**: Similar to C# interfaces, define contracts for objects
- **Generics**: Same concept as C# generics (`Array<T>`, `List<T>`)
- **Classes**: Similar syntax and inheritance model

### Key Differences
- **No namespaces**: Use ES6 modules with `import/export` instead
- **Duck typing**: If it looks like a duck and quacks like a duck, it's a duck (structural typing)
- **Optional properties**: Use `?` for optional (like C#'s nullable types)
- **Modules**: Every file is its own module, no need for `namespace` or `using`

### Example Comparison

**C#:**
```csharp
// User.cs
public class User {
    public string Name { get; set; }
    public int Age { get; set; }
}

// Program.cs
using MyApp.Models;
User user = new User { Name = "John", Age = 30 };
```

**TypeScript:**
```typescript
// User.ts
export interface User {
  name: string;
  age: number;
}

// app.ts
import { User } from './User';
const user: User = { name: "John", age: 30 };
```

---

## React Fundamentals

### What is React?
Think of React as a **component-based UI library** where:
- **Components** = Reusable UI pieces (like WPF UserControls or Blazor components)
- **Props** = Input parameters (like method parameters or component properties)
- **State** = Internal component data (like private fields that trigger UI updates)

### React Components vs C# Classes

**C# Class:**
```csharp
public class Button {
    private int clickCount = 0;

    public void OnClick() {
        clickCount++;
        UpdateUI(); // Manual UI update
    }
}
```

**React Component:**
```typescript
function Button() {
    const [clickCount, setClickCount] = useState(0);

    const onClick = () => {
        setClickCount(clickCount + 1); // Automatic UI re-render!
    };

    return <button onClick={onClick}>Clicked {clickCount} times</button>;
}
```

### Key React Concepts

#### 1. **JSX/TSX** (Like C# string interpolation on steroids)
JSX lets you write HTML-like syntax in JavaScript/TypeScript:

```typescript
// This is valid TypeScript with JSX
const element = <h1>Hello, {name}!</h1>;

// Behind the scenes, it compiles to:
const element = React.createElement('h1', null, 'Hello, ', name, '!');
```

#### 2. **Hooks** (React's state management)
Hooks are special functions that let you "hook into" React features:

- `useState` - Component state (like a private field that triggers re-render)
- `useEffect` - Side effects (like event handlers or C# property changed events)
- `useRef` - Direct DOM access (like getting a control by ID)

#### 3. **Props** (Component Parameters)
Props are like method parameters but for components:

```typescript
// Define props interface (like method signature)
interface GreetingProps {
    name: string;
    age: number;
}

// Component receives props (like a method receiving parameters)
const Greeting: React.FC<GreetingProps> = ({ name, age }) => {
    return <div>Hello {name}, you are {age} years old</div>;
};

// Usage (like calling a method)
<Greeting name="John" age={30} />
```

---

## Project Architecture

### File Structure (Similar to C# Project Structure)

```
movie-dle/
├── src/
│   ├── types.ts              // Like C# interfaces/models (Data Transfer Objects)
│   ├── data/
│   │   └── movies.ts         // Like a repository or static data service
│   ├── utils/
│   │   └── gameLogic.ts      // Like a service class with business logic
│   ├── components/           // Like WPF UserControls or Blazor components
│   │   ├── SearchInput.tsx   // Reusable search component
│   │   ├── FeedbackCell.tsx  // Individual cell component
│   │   ├── GuessRow.tsx      // Row of cells component
│   │   ├── GameBoard.tsx     // Board container component
│   │   └── HowToPlay.tsx     // Modal component
│   ├── App.tsx               // Main application component (like MainWindow or App.xaml.cs)
│   └── main.tsx              // Entry point (like Program.cs Main method)
```

### Component Hierarchy (Like C# Object Hierarchy)

```
App (Root Component)
├── SearchInput
├── GameBoard
│   └── GuessRow (multiple instances)
│       └── FeedbackCell (7 per row)
└── HowToPlay (Modal)
```

---

## Code Walkthrough

### 1. **types.ts** - Data Models (Like C# DTOs)

```typescript
// This is like defining C# classes/interfaces for your data models
export interface Movie {
  id: number;                    // Like: public int Id { get; set; }
  title: string;                 // Like: public string Title { get; set; }
  mpaaRating: string;            // Like: public string MpaaRating { get; set; }
  releaseYear: number;           // Like: public int ReleaseYear { get; set; }
  genres: string[];              // Like: public List<string> Genres { get; set; }
  leadActors: string[];          // Like: public List<string> LeadActors { get; set; }
  director: string;              // Like: public string Director { get; set; }
  rtAudienceScore: number;       // Like: public int RtAudienceScore { get; set; }
  rtCriticsScore: number;        // Like: public int RtCriticsScore { get; set; }
}

// Union types (like C# enums, but more flexible)
export type MatchType = 'exact' | 'partial' | 'none';
// In C#: public enum MatchType { Exact, Partial, None }

export type GameStatus = 'playing' | 'won' | 'lost';
// In C#: public enum GameStatus { Playing, Won, Lost }

export interface GuessResult {
  movie: Movie;
  feedback: {
    mpaaRating: MatchType;
    releaseYear: MatchType;
    // ... etc
  };
  yearDirection?: 'higher' | 'lower' | 'exact';  // ? means optional (like nullable)
}
```

**Key Points:**
- `interface` = C# interface (defines shape of object)
- `type` = Type alias (like C# `using` alias or enum)
- `[]` = Array (like C# `List<T>`)
- `?` = Optional property (like C# `Nullable<T>` or `T?`)
- `export` = Make available to other files (like C# `public`)

---

### 2. **movies.ts** - Data Repository (Like C# Static Data Service)

```typescript
import { Movie } from '../types';  // Like: using MyApp.Models;

// Array of movies (like: public static List<Movie> Movies = new List<Movie> { ... })
export const movies: Movie[] = [
  {
    id: 1,
    title: "The Shawshank Redemption",
    mpaaRating: "R",
    releaseYear: 1994,
    genres: ["Drama", "Crime"],
    leadActors: ["Tim Robbins", "Morgan Freeman"],
    director: "Frank Darabont",
    rtAudienceScore: 98,
    rtCriticsScore: 91
  },
  // ... more movies
];

// Static method (like: public static Movie GetRandomMovie())
export function getRandomMovie(): Movie {
  const randomIndex = Math.floor(Math.random() * movies.length);
  return movies[randomIndex];
}
```

**C# Equivalent:**
```csharp
public static class MovieRepository {
    public static List<Movie> Movies = new List<Movie> {
        new Movie {
            Id = 1,
            Title = "The Shawshank Redemption",
            // ... properties
        }
    };

    public static Movie GetRandomMovie() {
        var random = new Random();
        return Movies[random.Next(Movies.Count)];
    }
}
```

---

### 3. **gameLogic.ts** - Business Logic (Like C# Service Class)

```typescript
import { Movie, GuessResult, MatchType } from '../types';

// This is like a static utility class in C#
// public static class GameLogic { ... }

export function compareMovies(guess: Movie, target: Movie): GuessResult {
  // Helper function (like a private method)
  // private static MatchType CompareArrays(List<string> arr1, List<string> arr2)
  const compareArrays = (arr1: string[], arr2: string[]): MatchType => {
    if (arr1.length === 0 || arr2.length === 0) return 'none';

    // arr1.some() is like arr1.Any() in LINQ
    const hasMatch = arr1.some(item => arr2.includes(item));

    // arr1.every() is like arr1.All() in LINQ
    const allMatch = arr1.every(item => arr2.includes(item)) &&
                     arr2.every(item => arr1.includes(item));

    if (allMatch) return 'exact';
    if (hasMatch) return 'partial';
    return 'none';
  };

  // Another helper function
  const compareScores = (score1: number, score2: number): MatchType => {
    if (score1 === score2) return 'exact';
    if (Math.abs(score1 - score2) <= 10) return 'partial';
    return 'none';
  };

  // Determine direction with conditional logic
  let yearDirection: 'higher' | 'lower' | 'exact';
  if (guess.releaseYear === target.releaseYear) {
    yearDirection = 'exact';
  } else if (guess.releaseYear < target.releaseYear) {
    yearDirection = 'higher';
  } else {
    yearDirection = 'lower';
  }

  // Return object (like: return new GuessResult { ... })
  return {
    movie: guess,
    feedback: {
      mpaaRating: guess.mpaaRating === target.mpaaRating ? 'exact' : 'none',
      releaseYear: guess.releaseYear === target.releaseYear ? 'exact' : 'none',
      genres: compareArrays(guess.genres, target.genres),
      leadActors: compareArrays(guess.leadActors, target.leadActors),
      director: guess.director === target.director ? 'exact' : 'none',
      rtAudienceScore: compareScores(guess.rtAudienceScore, target.rtAudienceScore),
      rtCriticsScore: compareScores(guess.rtCriticsScore, target.rtCriticsScore),
    },
    yearDirection,
  };
}

// Another utility function
export function isWinningGuess(result: GuessResult): boolean {
  // Object.values() gets all property values (like reflection)
  // .every() is like LINQ's .All()
  return Object.values(result.feedback).every(match => match === 'exact');
}
```

**Key JavaScript/TypeScript Concepts:**
- `=>` = Arrow function (like C# lambda `=>`)
- `const` = Immutable variable (like C# `const` or `readonly`)
- `some()` = LINQ's `Any()`
- `every()` = LINQ's `All()`
- `includes()` = LINQ's `Contains()`
- `Object.values()` = Get all values from object (like reflection)

---

### 4. **SearchInput.tsx** - React Component (Like C# UserControl)

```typescript
import React, { useState, useRef, useEffect } from 'react';
import { Movie } from '../types';

// Define props interface (like: public class SearchInputProps { ... })
interface SearchInputProps {
  movies: Movie[];
  onSelectMovie: (movie: Movie) => void;  // Like: Action<Movie> or delegate void OnSelectMovie(Movie movie)
  disabled: boolean;
}

// Functional component (like: public class SearchInput : UserControl { ... })
// React.FC<Props> means "React Functional Component with these props"
export const SearchInput: React.FC<SearchInputProps> = ({
  movies,          // Destructuring props (like: var movies = props.movies)
  onSelectMovie,
  disabled,
}) => {
  // useState Hook - Component state (like private fields with property changed notification)
  // In C#: private string _searchTerm; public string SearchTerm { get { return _searchTerm; } set { _searchTerm = value; OnPropertyChanged(); } }
  const [searchTerm, setSearchTerm] = useState('');  // useState<string>('') - generic type with initial value
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredMovies, setFilteredMovies] = useState<Movie[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);

  // useRef Hook - Direct reference to DOM element (like: private TextBox _inputRef;)
  const inputRef = useRef<HTMLInputElement>(null);

  // useEffect Hook - Side effects / event handlers
  // Runs when dependencies change (like C# property changed event or WPF dependency properties)
  useEffect(() => {
    // This code runs whenever searchTerm or movies change
    if (searchTerm.trim() === '') {
      setFilteredMovies([]);
      setShowSuggestions(false);
      return;
    }

    // Filter movies (like LINQ: movies.Where(m => m.Title.Contains(searchTerm)))
    const filtered = movies.filter((movie) =>
      movie.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    setFilteredMovies(filtered.slice(0, 10)); // Take first 10 (like: .Take(10))
    setShowSuggestions(filtered.length > 0);
    setSelectedIndex(-1);
  }, [searchTerm, movies]); // Dependency array - re-run when these change

  // Event handler (like: private void HandleSelect(Movie movie) { ... })
  const handleSelect = (movie: Movie) => {
    onSelectMovie(movie);  // Call parent callback (like raising an event)
    setSearchTerm('');
    setShowSuggestions(false);
    setSelectedIndex(-1);
  };

  // Keyboard event handler (like: private void HandleKeyDown(KeyEventArgs e) { ... })
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) =>  // prev is previous value (like: n => n + 1 in LINQ)
        prev < filteredMovies.length - 1 ? prev + 1 : prev
      );
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (selectedIndex >= 0 && filteredMovies[selectedIndex]) {
        handleSelect(filteredMovies[selectedIndex]);
      }
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
      setSelectedIndex(-1);
    }
  };

  // Return JSX (like: this.Content = ... in WPF)
  // This is the UI markup - similar to XAML but in JavaScript
  return (
    <div className="relative w-full max-w-2xl">
      {/* Input element (like: <TextBox ... />) */}
      <input
        ref={inputRef}                              // Reference to DOM element
        type="text"
        value={searchTerm}                          // Two-way binding value
        onChange={(e) => setSearchTerm(e.target.value)}  // Event handler (like TextChanged)
        onKeyDown={handleKeyDown}                   // Keyboard event
        onFocus={() => searchTerm && setShowSuggestions(true)}
        disabled={disabled}
        placeholder="Type a movie title..."
        className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
      />

      {/* Conditional rendering (like: if (showSuggestions) { ... }) */}
      {showSuggestions && filteredMovies.length > 0 && (
        <ul className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
          {/* Loop through items (like: foreach (var movie in filteredMovies) { ... }) */}
          {filteredMovies.map((movie, index) => (
            <li
              key={movie.id}                        // Unique key for React (required for lists)
              onClick={() => handleSelect(movie)}   // Click handler
              className={`px-4 py-2 cursor-pointer hover:bg-blue-100 ${
                index === selectedIndex ? 'bg-blue-100' : ''
              }`}
            >
              <div className="font-semibold">{movie.title}</div>
              <div className="text-sm text-gray-600">
                {movie.releaseYear} • {movie.director}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
```

**Key React/JSX Concepts:**
- `useState(initialValue)` - State hook (auto re-renders on change)
- `useEffect(() => { ... }, [deps])` - Runs when dependencies change
- `useRef()` - Direct DOM reference (like WPF's x:Name)
- `className` - CSS classes (not `class` because `class` is a JS keyword)
- `{variable}` - Embed JavaScript expressions in JSX
- `{condition && <Element />}` - Conditional rendering
- `array.map()` - Loop to create elements (like LINQ Select for UI)
- `key={id}` - Required for list items (helps React optimize)

---

### 5. **FeedbackCell.tsx** - Simple Display Component

```typescript
import React from 'react';
import { MatchType } from '../types';

interface FeedbackCellProps {
  label: string;
  value: string | number | string[];  // Union type (can be multiple types)
  matchType: MatchType;
  yearDirection?: 'higher' | 'lower' | 'exact';  // Optional prop
}

export const FeedbackCell: React.FC<FeedbackCellProps> = ({
  label,
  value,
  matchType,
  yearDirection,
}) => {
  // Helper function to determine CSS class based on match type
  // Like: private string GetBackgroundColor() { ... }
  const getBackgroundColor = () => {
    switch (matchType) {
      case 'exact':
        return 'bg-green-500';
      case 'partial':
        return 'bg-yellow-500';
      case 'none':
        return 'bg-red-500';
      default:
        return 'bg-gray-300';
    }
  };

  // Format value for display
  const formatValue = () => {
    if (Array.isArray(value)) {  // Like: if (value is string[])
      return value.join(', ');   // Like: string.Join(", ", value)
    }
    return value.toString();
  };

  // Get arrow symbol
  const getArrow = () => {
    if (!yearDirection) return null;  // Early return if undefined
    if (yearDirection === 'exact') return null;
    return yearDirection === 'higher' ? '↑' : '↓';
  };

  // Return JSX - the UI
  return (
    <div
      className={`${getBackgroundColor()} text-white p-3 rounded-lg text-center transition-colors duration-300 min-h-[80px] flex flex-col justify-center`}
    >
      <div className="text-xs font-semibold uppercase mb-1 opacity-90">
        {label}
      </div>
      <div className="text-sm font-bold break-words">
        {formatValue()}
        {yearDirection && yearDirection !== 'exact' && (
          <span className="ml-2 text-2xl">{getArrow()}</span>
        )}
      </div>
    </div>
  );
};
```

---

### 6. **GuessRow.tsx** - Composite Component

```typescript
import React from 'react';
import { GuessResult } from '../types';
import { FeedbackCell } from './FeedbackCell';

interface GuessRowProps {
  result: GuessResult;
}

// This component composes multiple FeedbackCell components
// Like creating a UserControl that contains multiple child controls
export const GuessRow: React.FC<GuessRowProps> = ({ result }) => {
  const { movie, feedback, yearDirection } = result;  // Destructuring

  return (
    <div className="mb-4">
      {/* Movie title header */}
      <div className="text-xl font-bold mb-2 text-gray-800">
        {movie.title}
      </div>

      {/* Grid of feedback cells (like a WPF Grid with 7 columns) */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-2">
        {/* Each FeedbackCell is like instantiating a child control */}
        <FeedbackCell
          label="MPAA Rating"
          value={movie.mpaaRating}
          matchType={feedback.mpaaRating}
        />
        <FeedbackCell
          label="Release Year"
          value={movie.releaseYear}
          matchType={feedback.releaseYear}
          yearDirection={yearDirection}
        />
        <FeedbackCell
          label="Genre"
          value={movie.genres}
          matchType={feedback.genres}
        />
        <FeedbackCell
          label="Lead Actors"
          value={movie.leadActors}
          matchType={feedback.leadActors}
        />
        <FeedbackCell
          label="Director"
          value={movie.director}
          matchType={feedback.director}
        />
        <FeedbackCell
          label="RT Audience"
          value={`${movie.rtAudienceScore}%`}
          matchType={feedback.rtAudienceScore}
        />
        <FeedbackCell
          label="RT Critics"
          value={`${movie.rtCriticsScore}%`}
          matchType={feedback.rtCriticsScore}
        />
      </div>
    </div>
  );
};
```

---

### 7. **GameBoard.tsx** - List Container Component

```typescript
import React from 'react';
import { GuessResult } from '../types';
import { GuessRow } from './GuessRow';

interface GameBoardProps {
  guesses: GuessResult[];  // Array of guesses
}

export const GameBoard: React.FC<GameBoardProps> = ({ guesses }) => {
  return (
    <div className="w-full max-w-6xl">
      {/* Conditional rendering - if no guesses, show message */}
      {guesses.length === 0 ? (
        <div className="text-center text-gray-500 py-8">
          Make your first guess to start playing!
        </div>
      ) : (
        // Otherwise, render list of GuessRow components
        <div className="space-y-6">
          {/* Loop through guesses and create GuessRow for each */}
          {/* Like: foreach (var guess in guesses) { ... } */}
          {guesses.map((guess, index) => (
            <GuessRow key={index} result={guess} />
          ))}
        </div>
      )}
    </div>
  );
};
```

---

### 8. **App.tsx** - Main Application Component (Like MainWindow in WPF)

```typescript
import { useState, useEffect } from 'react';
import { Movie, GuessResult, GameStatus } from './types';
import { movies, getRandomMovie } from './data/movies';
import { compareMovies, isWinningGuess } from './utils/gameLogic';
import { SearchInput } from './components/SearchInput';
import { GameBoard } from './components/GameBoard';
import { HowToPlay } from './components/HowToPlay';

const MAX_GUESSES = 6;

function App() {
  // STATE - Application state (like private fields in a C# class)

  // Initialize with a random movie (lazy initialization with arrow function)
  // Like: private Movie _targetMovie = GetRandomMovie();
  const [targetMovie, setTargetMovie] = useState<Movie>(() => getRandomMovie());

  // Array of guesses (like: private List<GuessResult> _guesses = new List<GuessResult>();)
  const [guesses, setGuesses] = useState<GuessResult[]>([]);

  // Game status (like: private GameStatus _gameStatus = GameStatus.Playing;)
  const [gameStatus, setGameStatus] = useState<GameStatus>('playing');

  // Modal visibility (like: private bool _showHowToPlay = false;)
  const [showHowToPlay, setShowHowToPlay] = useState(false);

  // Set to track guessed movie IDs (like: private HashSet<int> _guessedMovieIds = new HashSet<int>();)
  const [guessedMovieIds, setGuessedMovieIds] = useState<Set<number>>(new Set());

  // EFFECTS - Side effects (like event handlers or property changed notifications)

  // This runs whenever 'guesses' changes (like a PropertyChanged event handler)
  useEffect(() => {
    // Check win condition
    if (guesses.length > 0 && isWinningGuess(guesses[guesses.length - 1])) {
      setGameStatus('won');
    }
    // Check loss condition
    else if (guesses.length >= MAX_GUESSES) {
      setGameStatus('lost');
    }
  }, [guesses]); // Only re-run when guesses array changes

  // EVENT HANDLERS - Methods that respond to user actions

  // Handle user guess (like: private void HandleGuess(Movie movie) { ... })
  const handleGuess = (movie: Movie) => {
    // Guard clause - exit early if conditions not met
    if (gameStatus !== 'playing' || guessedMovieIds.has(movie.id)) {
      return;
    }

    // Compare guess to target
    const result = compareMovies(movie, targetMovie);

    // Update guesses array (React requires immutability - create new array)
    // Like: _guesses.Add(result); but we must create a NEW array
    setGuesses([...guesses, result]);  // Spread operator (...) creates new array with all items + new one

    // Update guessed IDs set (also creating new Set)
    setGuessedMovieIds(new Set([...guessedMovieIds, movie.id]));
  };

  // Reset game (like: private void HandleReset() { ... })
  const handleReset = () => {
    setTargetMovie(getRandomMovie());
    setGuesses([]);
    setGameStatus('playing');
    setGuessedMovieIds(new Set());
  };

  // Filter out already guessed movies (like LINQ: movies.Where(m => !guessedMovieIds.Contains(m.Id)))
  const availableMovies = movies.filter(movie => !guessedMovieIds.has(movie.id));

  // RENDER - Return the UI (like XAML markup in WPF)
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      <div className="container mx-auto px-4 py-8">

        {/* HEADER SECTION */}
        <header className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-2">
            Movie-dle
          </h1>
          <p className="text-gray-600 text-lg">
            Guess the movie in {MAX_GUESSES} tries!
          </p>
          <button
            onClick={() => setShowHowToPlay(true)}  // Lambda to set state
            className="mt-3 text-blue-600 hover:text-blue-800 underline font-semibold"
          >
            How to Play
          </button>
        </header>

        {/* GAME STATUS DISPLAY */}
        <div className="flex justify-center mb-6">
          <div className="bg-white rounded-lg shadow-md px-6 py-3">
            <span className="text-gray-700 font-semibold">
              Guesses: {guesses.length} / {MAX_GUESSES}
            </span>
          </div>
        </div>

        {/* SEARCH INPUT - Only show when game is active */}
        {/* Conditional rendering: {condition && <Component />} */}
        {gameStatus === 'playing' && (
          <div className="flex justify-center mb-8">
            <SearchInput
              movies={availableMovies}
              onSelectMovie={handleGuess}  // Pass callback function
              disabled={gameStatus !== 'playing'}
            />
          </div>
        )}

        {/* WIN/LOSS MESSAGE - Only show when game is over */}
        {gameStatus !== 'playing' && (
          <div className="flex justify-center mb-8">
            <div
              className={`${
                gameStatus === 'won' ? 'bg-green-500' : 'bg-red-500'
              } text-white rounded-lg shadow-lg px-8 py-6 text-center max-w-md`}
            >
              <h2 className="text-3xl font-bold mb-2">
                {gameStatus === 'won' ? 'Congratulations!' : 'Game Over'}
              </h2>
              <p className="text-lg mb-4">
                {gameStatus === 'won'
                  ? `You guessed the movie in ${guesses.length} ${
                      guesses.length === 1 ? 'try' : 'tries'
                    }!`
                  : `The movie was: ${targetMovie.title}`}
              </p>

              {/* Show movie details on loss */}
              {gameStatus === 'lost' && (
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

        {/* GAME BOARD - Show all guesses */}
        <div className="flex justify-center">
          <GameBoard guesses={guesses} />
        </div>

        {/* HOW TO PLAY MODAL */}
        <HowToPlay
          isOpen={showHowToPlay}
          onClose={() => setShowHowToPlay(false)}
        />
      </div>
    </div>
  );
}

export default App;
```

**Key Patterns in App.tsx:**
- **State Management**: All mutable data is in `useState` hooks
- **Immutability**: Always create new arrays/objects when updating state (never mutate directly)
- **Conditional Rendering**: Use `&&` or ternary operators for showing/hiding UI
- **Event Handlers**: Pass functions as props (like event handlers in C#)
- **Component Composition**: Build complex UI from smaller components

---

## Key React Patterns & Best Practices

### 1. **Immutability** (CRITICAL in React)

**Wrong (C# style - mutating):**
```typescript
// DON'T DO THIS IN REACT
const handleGuess = (movie: Movie) => {
  guesses.push(result);       // ❌ Mutating array directly
  setGuesses(guesses);        // React won't detect change!
};
```

**Correct (React style - immutable):**
```typescript
// DO THIS INSTEAD
const handleGuess = (movie: Movie) => {
  setGuesses([...guesses, result]);  // ✅ Create new array
};
```

### 2. **Dependency Arrays in useEffect**

```typescript
// Run once on mount (like constructor)
useEffect(() => {
  console.log('Component mounted');
}, []); // Empty array = run once

// Run when specific values change (like property changed event)
useEffect(() => {
  console.log('Guesses changed');
}, [guesses]); // Re-run when guesses change

// Run on every render (usually avoid this)
useEffect(() => {
  console.log('Something rendered');
}); // No array = run every render
```

### 3. **Event Handlers**

```typescript
// Inline arrow function (creates new function each render)
<button onClick={() => handleClick(id)}>Click</button>

// Function reference (better performance)
<button onClick={handleClick}>Click</button>

// Event object available
<input onChange={(e) => setValue(e.target.value)} />
```

### 4. **Conditional Rendering**

```typescript
// If-else with ternary
{isLoggedIn ? <Dashboard /> : <Login />}

// If only (no else)
{isLoggedIn && <Dashboard />}

// Complex conditional
{
  status === 'loading' ? <Spinner /> :
  status === 'error' ? <Error /> :
  <Content />
}
```

---

## Common Gotchas for C# Developers

1. **=== vs ==**: Use `===` (strict equality) in JavaScript/TypeScript
   - `==` does type coercion (5 == "5" is true)
   - `===` checks type and value (5 === "5" is false)

2. **Semicolons**: Optional but recommended

3. **`this` keyword**: Doesn't work like C# in arrow functions
   - Arrow functions don't have their own `this`
   - Regular functions do have `this` (but it's confusing)

4. **Async/Await**: Works similarly to C#
   ```typescript
   const fetchData = async () => {
     const response = await fetch(url);
     const data = await response.json();
     return data;
   };
   ```

5. **No method overloading**: JavaScript doesn't support method overloading
   - Use optional parameters or union types instead

6. **Null vs Undefined**: JavaScript has both
   - `null` = explicitly set to nothing
   - `undefined` = hasn't been set yet
   - Use `??` (nullish coalescing) like C#'s `??`

---

## Summary

**TypeScript + React** is like **C# + WPF/Blazor** with some key differences:

| C# + WPF | TypeScript + React |
|----------|-------------------|
| `class MyControl : UserControl` | `const MyComponent: React.FC = () => { ... }` |
| Private fields | `useState` hooks |
| PropertyChanged events | `useEffect` hooks |
| XAML markup | JSX/TSX markup |
| Data binding | Props and state |
| LINQ | Array methods (`.map()`, `.filter()`, `.some()`, etc.) |
| `List<T>` | `Array<T>` or `T[]` |
| Namespaces | ES6 modules (import/export) |
| Interfaces | Interfaces (similar) |

**Mental Model:**
- **Components** = Reusable UI classes
- **Props** = Input parameters (immutable)
- **State** = Internal data that triggers re-renders when changed
- **Hooks** = Special functions that "hook into" React features
- **Immutability** = Always create new objects/arrays, never mutate

The code is organized in a clean, modular way where each component has a single responsibility, and business logic is separated from UI components - similar to MVVM or Clean Architecture principles in C#.
