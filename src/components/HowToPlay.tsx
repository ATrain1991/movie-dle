import React from 'react';

interface HowToPlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HowToPlay: React.FC<HowToPlayProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-800">How to Play</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
          >
            ×
          </button>
        </div>

        <div className="space-y-4 text-gray-700">
          <p>
            Guess the movie in 6 tries! After each guess, you'll get feedback on
            how close your guess was to the target movie.
          </p>

          <div>
            <h3 className="font-bold text-lg mb-2">Feedback Categories:</h3>
            <ul className="list-disc list-inside space-y-1">
              <li><strong>MPAA Rating:</strong> G, PG, PG-13, R, etc.</li>
              <li><strong>Release Year:</strong> Arrows indicate if the target year is higher (↑) or lower (↓)</li>
              <li><strong>Genre:</strong> Movie genres</li>
              <li><strong>Lead Actors:</strong> Main actors in the film</li>
              <li><strong>Director:</strong> The film's director</li>
              <li><strong>RT Audience Score:</strong> Rotten Tomatoes audience score</li>
              <li><strong>RT Critics Score:</strong> Rotten Tomatoes critics score</li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-2">Color Guide:</h3>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-green-500 rounded"></div>
                <span><strong>Green:</strong> Exact match!</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-yellow-500 rounded"></div>
                <span><strong>Yellow:</strong> Partial match (some overlap in genres/actors, or score within 10 points)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-red-500 rounded"></div>
                <span><strong>Red:</strong> No match</span>
              </div>
            </div>
          </div>

          <p className="text-sm italic">
            Use the search box to find and select movies. Good luck!
          </p>
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full bg-blue-500 text-white py-3 rounded-lg hover:bg-blue-600 font-semibold"
        >
          Got it!
        </button>
      </div>
    </div>
  );
};
