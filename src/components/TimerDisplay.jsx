import React from 'react';
import './TimerDisplay.css';

export function TimerDisplay({ timeLeft, progress, activeColor }) {
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  const radius = 120;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className="timer-container">
      <svg className="timer-svg" width="300" height="300" viewBox="0 0 300 300">
        {/* Background circle */}
        <circle
          className="timer-circle-bg"
          cx="150"
          cy="150"
          r={radius}
        />
        {/* Progress circle */}
        <circle
          className="timer-circle-progress"
          cx="150"
          cy="150"
          r={radius}
          style={{
            strokeDasharray: circumference,
            strokeDashoffset: strokeDashoffset,
            stroke: activeColor,
            filter: `drop-shadow(0 0 8px ${activeColor}80)`
          }}
        />
      </svg>
      <div className="timer-text-container">
        <h2 className="timer-text" style={{ color: activeColor, textShadow: `0 0 20px ${activeColor}80` }}>
          {formattedTime}
        </h2>
      </div>
    </div>
  );
}
