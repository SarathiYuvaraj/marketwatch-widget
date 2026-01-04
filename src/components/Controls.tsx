import React from 'react';
import { ControlsProps } from '../types';

const Controls: React.FC<ControlsProps> = ({ paused, setPaused, threshold, setThreshold }) => (
  <div className="controls">
  <button
    onClick={() => setPaused(!paused)}
    aria-pressed={paused}
    aria-label={paused ? 'Resume price updates' : 'Pause price updates'}
  >
    {paused ? 'Resume' : 'Pause'}
  </button>

  <input
    type="number"
    value={threshold}
    onChange={e => setThreshold(Number(e.target.value))}
    aria-label="Set threshold price for alert"
  />
</div>

);

export default React.memo(Controls);
