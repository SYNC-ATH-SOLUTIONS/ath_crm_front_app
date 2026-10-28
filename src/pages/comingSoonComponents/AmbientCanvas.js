import React from "react";

const AmbientCanvas = () => {
  return (
    <div className="ath-ambient-canvas" aria-hidden="true">
      <div className="ath-grid-pattern" />
      <div className="ath-glow-orb ath-glow-orb-1" />
      <div className="ath-glow-orb ath-glow-orb-2" />
      <div className="ath-glow-orb ath-glow-orb-3" />
    </div>
  );
};

export default AmbientCanvas;
