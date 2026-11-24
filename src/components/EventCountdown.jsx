import { useEffect, useState } from "react";

const timeUnits = [
  ["days", 24 * 60 * 60],
  ["hours", 60 * 60],
  ["minutes", 60],
  ["seconds", 1],
];

function getTimeLeft(targetTime, currentTime) {
  let remainingSeconds = Math.max(
    0,
    Math.floor((targetTime - currentTime) / 1000),
  );

  return Object.fromEntries(
    timeUnits.map(([unit, unitSeconds]) => {
      const value = Math.floor(remainingSeconds / unitSeconds);
      remainingSeconds %= unitSeconds;
      return [unit, value];
    }),
  );
}

export function EventCountdown({ event }) {
  const targetTime = new Date(event.startsAt).getTime();
  const [currentTime, setCurrentTime] = useState(Date.now);
  const hasStarted = currentTime >= targetTime;

  useEffect(() => {
    const timerId = window.setInterval(() => setCurrentTime(Date.now()), 1000);
    return () => window.clearInterval(timerId);
  }, []);

  return (
    <section
      className="event-countdown"
      aria-label={`Countdown to ${event.eyebrow}`}
    >
      <p className="eyebrow">The celebration begins in</p>
      {hasStarted ? (
        <p className="countdown-started">The celebration has begun!</p>
      ) : (
        <div className="countdown-units" role="timer">
          {Object.entries(getTimeLeft(targetTime, currentTime)).map(([unit, value]) => (
            <div className="countdown-unit" key={unit}>
              <span className="countdown-value">{String(value).padStart(2, "0")}</span>
              <span className="countdown-label">{unit}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
