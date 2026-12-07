import { contactEmail } from "../data/wedding.js";
import { createCalendarDataUri } from "../utils/calendar.js";
import { getEventStatus } from "../utils/eventStatus.js";
import { createRsvpMailto } from "../utils/rsvp.js";
import { EventCountdown } from "./EventCountdown.jsx";
import { Photo } from "./Photo.jsx";

export function EventSection({ event, currentTime, nextEvent }) {
  const rsvpLink = createRsvpMailto(contactEmail, [event]);
  const status = getEventStatus(event, currentTime);

  return (
    <article
      className={`event-card event-card--${event.id} event-card--status-${status}`}
      id={event.id}
    >
      <div className="event-layout">
        <Photo
          src={event.image}
          alt={`${event.eyebrow} for Vikas and Twinkle`}
          expandable
        />
        <div className="event-copy">
          <p className="eyebrow">{event.eyebrow}</p>
          <h2>{event.title}</h2>
          <p>{event.description}</p>
          <EventCountdown
            event={event}
            currentTime={currentTime}
            nextEvent={nextEvent}
          />
          {event.dateVenue && <p className="event-note">{event.dateVenue}</p>}
          {event.googleMapsUrl && (
            <a
              className="text-link event-map-link"
              href={event.googleMapsUrl}
              target="_blank"
              rel="noreferrer"
            >
              View venue on Google Maps
            </a>
          )}
          {event.note && <p className="event-custom-note">{event.note}</p>}
          {event.schedule?.length > 0 && (
            <section
              className="event-schedule"
              aria-label={`${event.eyebrow} expected schedule`}
            >
              <p className="eyebrow">Expected schedule</p>
              <ul>
                {event.schedule.map((item) => (
                  <li key={`${item.time}-${item.title}`}>
                    <time>{item.time}</time>
                    <span>{item.title}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {event.id === "wedding" && event.baraatTrackingUrl && (
            <section className="baraat-tracking" aria-label="Baraat bus live tracking">
              <p className="eyebrow">Live baraat bus location</p>
              <p>Follow the baraat as it travels from home to the wedding lawn.</p>
              <a
                className="button tracking-button"
                href={event.baraatTrackingUrl}
                target="_blank"
                rel="noreferrer"
              >
                Track the baraat
              </a>
            </section>
          )}
          {event.homeCelebration && (
            <section className="home-celebration" aria-label={event.homeCelebration.title}>
              <p className="eyebrow">{event.homeCelebration.title}</p>
              <p className="home-celebration-venue">{event.homeCelebration.venue}</p>
              <p>{event.homeCelebration.address}</p>
              <a
                className="text-link event-map-link"
                href={event.homeCelebration.googleMapsUrl}
                target="_blank"
                rel="noreferrer"
              >
                View Haldi &amp; Mehndi location on Google Maps
              </a>
            </section>
          )}
          <a
            className="button calendar-button"
            href={createCalendarDataUri(event)}
            download={`vikas-twinkle-${event.id}.ics`}
          >
            Add to calendar
          </a>
          <a
            className="text-link"
            href={rsvpLink}
          >
            RSVP by email
          </a>
        </div>
      </div>
    </article>
  );
}
