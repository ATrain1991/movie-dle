import React from 'react';
import { GameType } from '../types';

interface GameTypeOptionProps {
  gameType: GameType;
  isSelected: boolean;
  onSelect: () => void;
}

export const GameTypeOption: React.FC<GameTypeOptionProps> = ({
  gameType,
  isSelected,
  onSelect,
}) => {
  const config: Record<GameType, { label: string; description: string; icon: string }> = {
    director: {
      label: 'Director Mode',
      description: 'Guess movies by a specific director',
      icon: '🎬',
    },
    actor: {
      label: 'Actor Mode',
      description: 'Guess movies starring a specific actor',
      icon: '🎭',
    },
    year: {
      label: 'Year Mode',
      description: 'Guess movies from a specific year',
      icon: '📅',
    },
    genre: {
      label: 'Genre Mode',
      description: 'Guess movies from a specific genre',
      icon: '🎪',
    },
  };

  const { label, description, icon } = config[gameType];

  return (
    <button
      onClick={onSelect}
      className={`p-6 rounded-xl font-semibold transition-all transform hover:scale-105 hover:shadow-xl ${
        isSelected
          ? 'bg-blue-600 text-white shadow-lg'
          : 'bg-white text-gray-700 hover:bg-blue-50 border-2 border-gray-200'
      }`}
    >
      <div className="text-4xl mb-3">{icon}</div>
      <div className="text-xl font-bold mb-2">{label}</div>
      <div className="text-sm opacity-80">{description}</div>
    </button>
  );
};
