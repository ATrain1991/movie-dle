import React from 'react';
import { GameType, GAME_TYPES } from '../types';
import { GameTypeOption } from './GameTypeOption';

interface GameTypeSelectionProps {
  onSelectGameType: (type: GameType) => void;
}

export const GameTypeSelection: React.FC<GameTypeSelectionProps> = ({
  onSelectGameType,
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
      <div className="max-w-2xl w-full px-4">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            Movie-dle
          </h1>
          <p className="text-xl text-gray-600 mb-2">
            Choose your game mode
          </p>
          <p className="text-gray-500">
            Select a category to start guessing movies!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {GAME_TYPES.map((type) => (
            <GameTypeOption
              key={type}
              gameType={type}
              isSelected={false}
              onSelect={() => onSelectGameType(type)}
            />
          ))}
        </div>
      </div>
    </div>
  );
};