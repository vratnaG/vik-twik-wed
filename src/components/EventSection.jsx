import { contactEmail } from "../data/wedding.js";
import { createRsvpMailto } from "../utils/rsvp.js";
import { EventCountdown } from "./EventCountdown.jsx";
import { Photo } from "./Photo.jsx";

export function EventSection({ event }) {
  const rsvpLink = createRsvpMailto(contactEmail, [event]);

  return (
    <article className={`event-card event-card--${event.id}`} id={event.id}>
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
          {event.startsAt && <EventCountdown event={event} />}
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
