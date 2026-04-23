import React from 'react';
import './ModeSelector.css';

export function ModeSelector({ modes, activeModeId, onModeChange }) {
  return (
    <div className="mode-selector">
      {modes.map((mode) => {
        const isActive = mode.id === activeModeId;
        return (
          <button
            key={mode.id}
            className={`mode-btn ${isActive ? 'active' : ''}`}
            onClick={() => onModeChange(mode.id)}
            style={{
              '--btn-color': mode.color
            }}
          >
            {mode.label}
          </button>
        );
      })}
    </div>
  );
}
