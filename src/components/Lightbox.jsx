import { useEffect, useRef } from "react";

/** Full-screen photo viewer built on <dialog>; closes on Esc, backdrop click or the × button. */
export default function Lightbox({ photo, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const dialog = ref.current;
    if (photo && !dialog.open) dialog.showModal();
    if (!photo && dialog.open) dialog.close();
  }, [photo]);

  return (
    <dialog ref={ref} className="lightbox" aria-label="Photo viewer" onClose={onClose} onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      {photo && (
        <figure>
          <button className="lightbox-close" type="button" aria-label="Close photo" onClick={onClose}>×</button>
          <img src={photo.src} alt={photo.alt} />
          {photo.caption && <figcaption>{photo.caption} <span>♡</span></figcaption>}
        </figure>
      )}
    </dialog>
  );
}
