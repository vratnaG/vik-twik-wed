import { useRef, useState } from "react";

export function Photo({ src, alt, className = "", expandable = false }) {
  const [isAvailable, setIsAvailable] = useState(true);
  const dialogRef = useRef(null);
  const imageSrc = isAvailable ? src : "/resources/images/photo-placeholder.svg";

  function handleImageError() {
    setIsAvailable(false);
  }

  return (
    <div className={`photo-frame ${className}`}>
      {expandable ? (
        <button
          className="photo-expand"
          type="button"
          aria-label={`View full-size image: ${alt}`}
          onClick={() => dialogRef.current?.showModal()}
        >
          <img
            src={imageSrc}
            alt=""
            onError={isAvailable ? handleImageError : undefined}
          />
          <span>View full image</span>
        </button>
      ) : (
        <img src={imageSrc} alt={alt} onError={isAvailable ? handleImageError : undefined} />
      )}
      {expandable && (
        <dialog
          ref={dialogRef}
          className="photo-lightbox"
          aria-label={`Full-size ${alt}`}
          onClick={(event) => {
            if (event.target === dialogRef.current) {
              dialogRef.current?.close();
            }
          }}
        >
          <button
            className="photo-lightbox-close"
            type="button"
            aria-label="Close full-size image"
            onClick={() => dialogRef.current?.close()}
          >
            Close
          </button>
          <img src={imageSrc} alt={alt} />
        </dialog>
      )}
    </div>
  );
}
