import React from 'react';
import './AmbientBackground.css';

const AmbientBackground = () => {
  return (
    <div className="ambient-bg">
      {/* Grid overlay */}
      <div className="ambient-grid" />

      {/* Gradient orbs */}
      <div className="ambient-orb ambient-orb-1" />
      <div className="ambient-orb ambient-orb-2" />
      <div className="ambient-orb ambient-orb-3" />
      <div className="ambient-orb ambient-orb-4" />
      <div className="ambient-orb ambient-orb-5" />

      {/* Noise texture */}
      <div className="ambient-noise" />
    </div>
  );
};

export default AmbientBackground;
