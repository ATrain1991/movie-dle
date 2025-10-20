import React from 'react';
import { GuessResult } from '../types';
import { GuessRow } from './GuessRow';

interface GameBoardProps {
  guesses: GuessResult[];
}

export const GameBoard: React.FC<GameBoardProps> = ({ guesses }) => {
  if (guesses.length === 0) {
    return (
      <div className="w-full max-w-7xl">
        <div className="text-center text-gray-500 py-8">
          Make your first guess to start playing!
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-7xl overflow-x-auto">
      <div className="bg-white rounded-lg shadow-xl border-2 border-gray-300">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-800 text-white">
              <th className="border border-gray-400 px-4 py-3 text-left font-bold text-sm uppercase">
                Movie Title
              </th>
              <th className="border border-gray-400 px-4 py-3 text-center font-bold text-sm uppercase">
                MPAA Rating
              </th>
              <th className="border border-gray-400 px-4 py-3 text-center font-bold text-sm uppercase">
                Year
              </th>
              <th className="border border-gray-400 px-4 py-3 text-center font-bold text-sm uppercase">
                Genres
              </th>
              <th className="border border-gray-400 px-4 py-3 text-center font-bold text-sm uppercase">
                Lead Actors
              </th>
              <th className="border border-gray-400 px-4 py-3 text-center font-bold text-sm uppercase">
                Director
              </th>
              <th className="border border-gray-400 px-4 py-3 text-center font-bold text-sm uppercase">
                RT Score
              </th>
            </tr>
          </thead>
          <tbody>
            {guesses.map((guess, index) => (
              <GuessRow key={index} result={guess} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
