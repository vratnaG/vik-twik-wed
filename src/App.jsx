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
const selectedVideo = selectedEvents.length > 1
  ? combinedEventsVideo
  : selectedEvents[0];
const heroRsvpEvents = selectedEvents.length > 0 ? selectedEvents : [events.wedding];
const heroRsvpLink = createRsvpMailto(contactEmail, heroRsvpEvents);

function App() {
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
          <img
            className="hero-image"
            src={personPage?.portrait ?? "/resources/images/wedding-hero.png"}
            alt={personPage ? `${personPage.name}, portrait` : "Vikas and Twinkle"}
            onError={(event) => {
              event.currentTarget.src = "/resources/images/photo-placeholder.svg";
            }}
          />
        </section>

        {personPage ? (
          <PersonPage person={personPage} />
        ) : (
          <>
            {(showWedding || showReception) && (
              <section className="events" aria-label="Wedding events">
                {showWedding && <EventSection event={events.wedding} />}
                {showReception && <EventSection event={events.reception} />}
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
