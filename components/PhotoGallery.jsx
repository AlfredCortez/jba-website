"use client";

import { useRef, useState } from "react";
import Photo from "./Photo";

// Photos that open full size. Uses the browser's own <dialog>, which handles focus and Escape.
export default function PhotoGallery({ photos }) {
  const dialog = useRef(null);
  const [selected, setSelected] = useState(photos[0]);

  function open(photo) {
    setSelected(photo);
    dialog.current.showModal();
  }

  return (
    <>
      <div className={photos.length > 1 ? "gallery gallery-three" : "gallery"}>
        {photos.map((photo) => (
          <button type="button" key={photo.file} onClick={() => open(photo)}>
            <Photo file={photo.file} alt={photo.alt} position={photo.position ?? "50% 58%"} className="" />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="Photo"
        onClick={(event) => event.target === dialog.current && dialog.current.close()}
      >
        <Photo file={selected.file} alt={selected.alt} className="full-photo" />
        <div className="button-row">
          <button type="button" className="button button-light" onClick={() => dialog.current.close()}>
            Close
          </button>
        </div>
      </dialog>
    </>
  );
}
