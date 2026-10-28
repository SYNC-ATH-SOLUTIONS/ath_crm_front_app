import React, { useState, useEffect } from "react";

const CountdownTimer = () => {
  const targetDate = new Date("2027-01-31T00:00:00");

  const calcTimeLeft = () => {
    const diff = targetDate.getTime() - Date.now();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((diff % (1000 * 60)) / 1000),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calcTimeLeft);

  useEffect(() => {
    const timer = setInterval(() => setTimeLeft(calcTimeLeft()), 1000);
    return () => clearInterval(timer);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const units = [
    { value: timeLeft.days, label: "Days" },
    { value: timeLeft.hours, label: "Hours" },
    { value: timeLeft.minutes, label: "Mins" },
    { value: timeLeft.seconds, label: "Secs" },
  ];

  return (
    <div className="csn-countdown" aria-label="Countdown to launch: January 31, 2027">
      <p className="csn-countdown-label-top">Launching in</p>
      <div className="csn-countdown-tiles">
        {units.map((u, i) => (
          <div className="csn-tile" key={u.label}>
            <span className="csn-tile-num">{String(u.value).padStart(2, "0")}</span>
            <span className="csn-tile-unit">{u.label}</span>
            {i < units.length - 1 && (
              <span className="csn-tile-sep" aria-hidden="true">:</span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default CountdownTimer;
