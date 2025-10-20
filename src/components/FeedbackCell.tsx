import React from 'react';
import { MatchType } from '../types';

interface FeedbackCellProps {
  value: string | number | string[];
  matchType: MatchType;
  direction?: 'higher' | 'lower' | 'exact';
  partialMatches?: string[]; // For genres/actors that partially match
}

export const FeedbackCell: React.FC<FeedbackCellProps> = ({
  value,
  matchType,
  direction,
  partialMatches = [],
}) => {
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

  const formatValue = () => {
    if (Array.isArray(value)) {
      // If we have partial matches and this is a partial match, highlight matching items
      if (matchType === 'partial' && partialMatches.length > 0) {
        return (
          <span>
            {value.map((item, index) => {
              const isMatch = partialMatches.includes(item);
              return (
                <React.Fragment key={index}>
                  {index > 0 && ', '}
                  <span className={isMatch ? 'text-green-200 font-extrabold' : ''}>
                    {item}
                  </span>
                </React.Fragment>
              );
            })}
          </span>
        );
      }
      return value.join(', ');
    }
    return value.toString();
  };

  const getArrow = () => {
    if (!direction || direction === 'exact') return null;
    return direction === 'higher' ? '↑' : '↓';
  };

  return (
    <td
      className={`${getBackgroundColor()} text-white border border-gray-300 px-4 py-3 text-center font-semibold transition-colors duration-300`}
    >
      <div className="text-sm break-words">
        {formatValue()}
        {direction && direction !== 'exact' && (
          <span className="ml-2 text-xl">{getArrow()}</span>
        )}
      </div>
    </td>
  );
};
