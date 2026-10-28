import React, { useState, useEffect } from "react";

const TARGET = new Date("2027-01-31T00:00:00");

const calcTimeLeft = () => {
  const diff = TARGET.getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  return {
    days:    Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours:   Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((diff % (1000 * 60)) / 1000),
  };
};

/* Single SVG ring unit */
const Ring = ({ value, max, label, delay }) => {
  const R  = 46;          /* ring radius */
  const C  = 2 * Math.PI * R;    /* circumference ≈ 289 */
  const pct = Math.max(0, Math.min(1, value / max));
  const dashOffset = C * (1 - pct);

  return (
    <div className="csn-ring-unit" style={{ animationDelay: delay }}>
      <div className="csn-ring-svg-wrap">
        <svg
          viewBox="0 0 110 110"
          className="csn-ring-svg"
          aria-hidden="true"
        >
          {/* Track */}
          <circle
            cx="55" cy="55" r={R}
            fill="none"
            stroke="rgba(255,255,255,0.07)"
            strokeWidth="7"
          />
          {/* Glow track fill */}
          <circle
            cx="55" cy="55" r={R}
            fill="none"
            stroke="rgba(251,196,58,0.12)"
            strokeWidth="7"
          />
          {/* Progress arc */}
          <circle
            cx="55" cy="55" r={R}
            fill="none"
            stroke="url(#ringGrad)"
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={dashOffset}
            style={{
              transform: "rotate(-90deg)",
              transformOrigin: "55px 55px",
              transition: "stroke-dashoffset 0.7s cubic-bezier(0.16,1,0.3,1)",
              filter: "drop-shadow(0 0 6px rgba(251,196,58,0.6))",
            }}
          />
          {/* Gradient def */}
          <defs>
            <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%"   stopColor="#fbc43a" />
              <stop offset="60%"  stopColor="#ffd768" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.9" />
            </linearGradient>
          </defs>
        </svg>

        {/* Center text */}
        <div className="csn-ring-center">
          <span className="csn-ring-num">{String(value).padStart(2, "0")}</span>
          <span className="csn-ring-label">{label}</span>
        </div>
      </div>
    </div>
  );
};

const RingCountdown = () => {
  const [t, setT] = useState(calcTimeLeft);

  useEffect(() => {
    const id = setInterval(() => setT(calcTimeLeft()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="csn-ring-countdown" aria-label="Countdown to launch January 31 2027">
      <p className="csn-ring-label-top">Launching In</p>
      <div className="csn-rings-grid">
        <Ring value={t.days}    max={365} label="Days"    delay="0s"    />
        <Ring value={t.hours}   max={24}  label="Hours"   delay="0.05s" />
        <Ring value={t.minutes} max={60}  label="Minutes" delay="0.1s"  />
        <Ring value={t.seconds} max={60}  label="Seconds" delay="0.15s" />
      </div>
    </div>
  );
};

export default RingCountdown;
