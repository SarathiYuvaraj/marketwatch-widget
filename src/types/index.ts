
export interface PriceData {
  time: number;   
  price: number;  
}


export interface PriceChartProps {
  prices: number[];
}


export interface ControlsProps {
  paused: boolean;
  setPaused: (paused: boolean) => void;
  threshold: number;
  setThreshold: (threshold: number) => void;
}


export interface TrendIndicatorProps {
  trend: 'up' | 'down' | 'neutral';
}


export {};
