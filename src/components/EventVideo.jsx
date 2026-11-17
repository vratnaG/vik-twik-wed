import { useState } from "react";

export function EventVideo({ event }) {
  const [isAvailable, setIsAvailable] = useState(false);

  return (
    <section className="event-video" aria-label={`${event.eyebrow} video preview`}>
      <div className="section-heading">
        <p className="eyebrow">A little preview</p>
        <h2>Our story in motion</h2>
      </div>
      {!isAvailable && (
        <div className="video-placeholder" role="status">
          <img src="/resources/images/photo-placeholder.svg" alt="" />
          <span className="play-icon" aria-hidden="true">▶</span>
          <span>{event.eyebrow} video will appear here</span>
        </div>
      )}
      <video
        className={`event-video-player${isAvailable ? "" : " is-hidden"}`}
        controls
        preload="metadata"
        onCanPlay={() => setIsAvailable(true)}
        onError={() => setIsAvailable(false)}
      >
        <source src={event.video} type="video/mp4" />
        Your browser does not support video playback.
      </video>
    </section>
  );
}
