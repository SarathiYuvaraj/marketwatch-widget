import React from 'react';
import { TrendIndicatorProps } from '../types';

const TrendIndicator: React.FC<TrendIndicatorProps> = ({ trend }) => {
  if (trend === 'up') return <span className="trend up">⬆</span>;
  if (trend === 'down') return <span className="trend down">⬇</span>;
  return <span className="trend neutral">➖</span>;
};

export default React.memo(TrendIndicator);
