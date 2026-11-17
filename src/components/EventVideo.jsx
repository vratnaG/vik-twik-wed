import { useState } from "react";

export function EventVideo({ event }) {
  const [hasError, setHasError] = useState(false);

  return (
    <section className="event-video" aria-label={`${event.eyebrow} video preview`}>
      <div className="section-heading">
        <p className="eyebrow">A little preview</p>
        <h2>Our story in motion</h2>
      </div>
      <video
        className="event-video-player"
        controls
        playsInline
        preload="metadata"
        poster={event.image}
        onCanPlay={() => setHasError(false)}
        onError={() => setHasError(true)}
      >
        <source src={event.video} type="video/mp4" />
        Your browser does not support video playback.
      </video>
      {hasError && (
        <p className="video-error" role="alert">
          This video could not be loaded. Please try again or use a different browser.
        </p>
      )}
    </section>
  );
}
