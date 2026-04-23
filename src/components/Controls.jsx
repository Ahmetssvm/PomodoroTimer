import React from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import './Controls.css';

export function Controls({ isRunning, onStartPause, onReset, activeColor }) {
  return (
    <div className="controls">
      <button 
        className="control-btn play-pause-btn" 
        onClick={onStartPause}
        style={{ 
          backgroundColor: activeColor,
          boxShadow: `0 8px 24px ${activeColor}66`
        }}
      >
        {isRunning ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="play-icon" />}
      </button>
      
      <button className="control-btn reset-btn glass-panel" onClick={onReset} title="Sıfırla">
        <RotateCcw size={24} />
      </button>
    </div>
  );
}
