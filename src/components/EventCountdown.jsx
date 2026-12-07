import { getEventStatus } from "../utils/eventStatus.js";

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

export function EventCountdown({ event, currentTime, nextEvent }) {
  const targetTime = new Date(event.journeyStartsAt ?? event.startsAt).getTime();
  const status = getEventStatus(event, currentTime);

  return (
    <section
      className={`event-countdown event-countdown--${status}`}
      aria-label={`Countdown to ${event.eyebrow}`}
    >
      <p className="eyebrow">
        {status === "upcoming" ? "The celebration begins in" : "Event status"}
      </p>
      {status === "active" ? (
        <p className="countdown-started">Happening now</p>
      ) : status === "completed" ? (
        <div>
          <p className="countdown-started">Celebration complete</p>
          {nextEvent && (
            <p className="countdown-next">
              Next up: {nextEvent.eyebrow}
              <a
                className="text-link"
                href={`/?pages=wedding,reception#${nextEvent.id}`}
              >
                See event details
              </a>
            </p>
          )}
        </div>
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
