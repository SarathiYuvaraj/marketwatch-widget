

import { PriceFeedService } from "../services/Pricefeedservice";
import React, { useEffect, useState, useCallback } from 'react';
import PriceChart from './PriceChart';
import Controls from './Controls';
import TrendIndicator from './TrendIndicator';
import "./MarketWatchStyles/MarketWatchStyles.css";

const feed = new PriceFeedService();

const MarketWatchWidget: React.FC = () => {
  const [prices, setPrices] = useState<number[]>([]);
  const [paused, setPaused] = useState(false);
  const [threshold, setThreshold] = useState<number>(150);
  const [currentPrice, setCurrentPrice] = useState<number>(0);

  const handlePrice = useCallback((price: number) => {
    setCurrentPrice(price);
    setPrices(prev => [...prev.slice(-29), price]); // last 30 ticks (~1 min)
  }, []);

  useEffect(() => {
    feed.subscribe(handlePrice);
    feed.start();
    return () => {
      feed.unsubscribe(handlePrice);
      feed.stop();
    };
  }, [handlePrice]);

  useEffect(() => {
    if (paused) feed.stop();
    else feed.start();
  }, [paused]);

  const trend =
    prices.length < 2
      ? 'neutral'
      : currentPrice > prices[prices.length - 2]
      ? 'up'
      : 'down';

  return (
    <div
  className={`marketwatch-widget ${currentPrice > threshold ? 'alert' : ''}`}
  role="region"
  aria-live="polite"
  aria-label="MarketWatch Dashboard displaying real-time asset prices"
>
  <h3 id="dashboard-title">MarketWatch Dashboard</h3>

  <div className="chart-container" role="img" aria-label="Price trend chart over last 1 minute">
    <PriceChart prices={prices} />
  </div>

  <Controls
    paused={paused}
    setPaused={setPaused}
    threshold={threshold}
    setThreshold={setThreshold}
  />

  <div className="current-price" aria-label={`Current price is ${currentPrice.toFixed(2)}`}>
    Current Price: {currentPrice.toFixed(2)}
    <TrendIndicator trend={trend} />
  </div>
</div>

  );
};

export default React.memo(MarketWatchWidget);
