import { useEffect, useState } from "react";
import { CoupleProfiles, PersonPage } from "./components/CoupleProfiles.jsx";
import { EventSection } from "./components/EventSection.jsx";
import { ContactSection } from "./components/ContactSection.jsx";
import { EventVideo } from "./components/EventVideo.jsx";
import { createRsvpMailto } from "./utils/rsvp.js";
import {
  combinedEventsVideo,
  contactEmail,
  contactNumber,
  couple,
  defaultPageIds,
  events,
  getPageIdsFromQuery,
  pageOptions,
} from "./data/wedding.js";
import { getEventStatus } from "./utils/eventStatus.js";
import "./styles.css";

const route = window.location.pathname.replace(/\/+$/, "") || "/";
const queryPageIds = getPageIdsFromQuery(
  new URLSearchParams(window.location.search).get("pages"),
);
const personRoute = couple.find((person) => route === `/${person.id}`);
const personPage = queryPageIds === null ? personRoute : null;
const selectedPageIds = queryPageIds ?? (
  route === "/reception"
    ? ["reception", "bride", "groom"]
    : personRoute
      ? [personRoute.id]
      : defaultPageIds
);
const selectedPages = pageOptions.filter((page) => selectedPageIds.includes(page.id));
const selectedPageSet = new Set(selectedPageIds);
const visiblePeople = selectedPageIds
  .map((id) => couple.find((person) => person.id === id))
  .filter(Boolean);
const showWedding = selectedPageSet.has("wedding");
const showReception = selectedPageSet.has("reception");
const selectedEvents = [events.wedding, events.reception]
  .filter((event) => selectedPageSet.has(event.id));
const heroRsvpEvents = selectedEvents.length > 0 ? selectedEvents : [events.wedding];
const heroRsvpLink = createRsvpMailto(contactEmail, heroRsvpEvents);

function App() {
  const [currentTime, setCurrentTime] = useState(Date.now);

  useEffect(() => {
    const timerId = window.setInterval(() => setCurrentTime(Date.now()), 1000);
    return () => window.clearInterval(timerId);
  }, []);

  const allEventsComplete = Object.values(events).every(
    (event) => getEventStatus(event, currentTime) === "completed",
  );
  const selectedVideo = allEventsComplete
    ? combinedEventsVideo
    : selectedEvents.length > 1
      ? combinedEventsVideo
      : selectedEvents[0];

  return (
    <>
      <header className="topbar">
        <a className="wordmark" href="/" aria-label="Vikas and Twinkle, home">
          V <span>&amp;</span> T
        </a>
        <nav aria-label="Main navigation">
          {selectedPages.map((page) => (
            <a key={page.id} href={`#${page.id}`}>
              {page.label}
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow">Together with our families</p>
            <h1>
              {personPage ? personPage.name : <>Vikas <span>&amp;</span> Twinkle</>}
            </h1>
            <p className="intro">
              {personPage
                ? `Meet ${personPage.role.toLowerCase()}`
                : "joyfully invite you to join us and celebrate"}
            </p>
            <a className="button" href={heroRsvpLink}>
              Celebrate with us
            </a>
          </div>
          <div className="hero-visual">
            <img
              className="hero-image"
              src={personPage?.portrait ?? "/resources/images/wedding-hero.png"}
              alt={personPage ? `${personPage.name}, portrait` : "Vikas and Twinkle"}
              onError={(event) => {
                event.currentTarget.src = "/resources/images/photo-placeholder.svg";
              }}
            />
          </div>
          {!personPage && !allEventsComplete && (
            <div className="party-sparkles" aria-hidden="true">
              {Array.from({ length: 18 }, (_, index) => (
                <span key={index} />
              ))}
            </div>
          )}
        </section>

        {personPage ? (
          <PersonPage person={personPage} />
        ) : (
          <>
            {(showWedding || showReception) && (
              <section className="events" aria-label="Wedding events">
                {showWedding && (
                  <EventSection
                    event={events.wedding}
                    currentTime={currentTime}
                    nextEvent={events.reception}
                  />
                )}
                {showReception && (
                  <EventSection
                    event={events.reception}
                    currentTime={currentTime}
                  />
                )}
              </section>
            )}
            {allEventsComplete && selectedEvents.length > 0 && (
              <section className="thank-you" aria-live="polite">
                <p className="eyebrow">With love and gratitude</p>
                <h2>Thank you for celebrating with us</h2>
                <p>
                  Your presence made our celebrations unforgettable. We hope you
                  enjoy looking back on these special memories.
                </p>
              </section>
            )}
            {selectedVideo && <EventVideo event={selectedVideo} />}
            {visiblePeople.length > 0 && <CoupleProfiles people={visiblePeople} />}
          </>
        )}
        <ContactSection email={contactEmail} phone={contactNumber} />
      </main>

      <footer>
        <p>Made with love</p>
        <p>Vikas &amp; Twinkle</p>
      </footer>
    </>
  );
}

export default App;
