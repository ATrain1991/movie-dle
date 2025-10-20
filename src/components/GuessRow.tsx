import React from 'react';
import { GuessResult } from '../types';
import { FeedbackCell } from './FeedbackCell';

interface GuessRowProps {
  result: GuessResult;
}

export const GuessRow: React.FC<GuessRowProps> = ({ result }) => {
  const {
    movie,
    feedback,
    yearDirection,
    mpaaDirection,
    rtScoreDirection,
    partialGenres = [],
    partialActors = []
  } = result;

  return (
    <tr className="hover:bg-gray-50 transition-colors">
      {/* Movie Title - First column, no color coding */}
      <td className="border border-gray-300 px-4 py-3 font-semibold text-gray-900 bg-gray-100">
        {movie.title}
      </td>

      {/* MPAA Rating */}
      <FeedbackCell
        value={movie.mpaaRating}
        matchType={feedback.mpaaRating}
        direction={mpaaDirection}
      />

      {/* Release Year */}
      <FeedbackCell
        value={movie.releaseYear}
        matchType={feedback.releaseYear}
        direction={yearDirection}
      />

      {/* Genres */}
      <FeedbackCell
        value={movie.genres}
        matchType={feedback.genres}
        partialMatches={partialGenres}
      />

      {/* Lead Actors */}
      <FeedbackCell
        value={movie.leadActors}
        matchType={feedback.leadActors}
        partialMatches={partialActors}
      />

      {/* Director */}
      <FeedbackCell
        value={movie.director}
        matchType={feedback.director}
      />

      {/* RT Score */}
      <FeedbackCell
        value={`${movie.rtScore}%`}
        matchType={feedback.rtScore}
        direction={rtScoreDirection}
      />
    </tr>
  );
};
