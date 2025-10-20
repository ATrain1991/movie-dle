import React, { useState, useRef, useEffect } from 'react';
import { Movie } from '../types';

interface SearchInputProps {
  movies: Movie[];
  onSelectMovie: (movie: Movie) => void;
  disabled: boolean;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  movies,
  onSelectMovie,
  disabled,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredMovies, setFilteredMovies] = useState<Movie[]>([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredMovies([]);
      setShowSuggestions(false);
      return;
    }

    const filtered = movies.filter((movie) =>
      movie.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredMovies(filtered.slice(0, 10)); // Show max 10 suggestions
    setShowSuggestions(filtered.length > 0);
    setSelectedIndex(-1);
  }, [searchTerm, movies]);

  const handleSelect = (movie: Movie) => {
    onSelectMovie(movie);
    setSearchTerm('');
    setShowSuggestions(false);
    setSelectedIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) =>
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

  return (
    <div className="relative w-full max-w-2xl">
      <input
        ref={inputRef}
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onKeyDown={handleKeyDown}
        onFocus={() => searchTerm && setShowSuggestions(true)}
        disabled={disabled}
        placeholder="Type a movie title..."
        className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 disabled:bg-gray-100 disabled:cursor-not-allowed"
      />

      {showSuggestions && filteredMovies.length > 0 && (
        <ul className="absolute z-10 w-full mt-1 bg-white border-2 border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
          {filteredMovies.map((movie, index) => (
            <li
              key={movie.id}
              onClick={() => handleSelect(movie)}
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
