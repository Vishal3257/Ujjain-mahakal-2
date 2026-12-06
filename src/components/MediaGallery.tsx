"use client";

import { useEffect, useState } from "react";
import { galleryItems } from "@/data/siteData";

export default function MediaGallery() {
  const [selected, setSelected] = useState<string | null>(null);

  useEffect(() => {
    const close = (event: KeyboardEvent) => event.key === "Escape" && setSelected(null);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, []);

  return (
    <>
      <div className="gallery-grid">
        {galleryItems.map((item) => (
          <button className="gallery-item" key={item.src} onClick={() => setSelected(item.src)} aria-label={`View ${item.alt}`}>
            <div style={{ width: "100%", height: "100%", background: "linear-gradient(135deg,#eccd91,#7d2935)" }} />
            <div className="gallery-overlay" />
          </button>
        ))}
      </div>
      {selected && (
        <div className="lightbox" role="dialog" aria-modal="true" onClick={() => setSelected(null)}>
          <button className="lightbox-close" aria-label="Close">×</button>
          <div style={{ width: "min(900px,86vw)", height: "72vh", borderRadius: 16, background: "linear-gradient(135deg,#eccd91,#7d2935)", boxShadow: "0 20px 60px rgba(0,0,0,.35)" }} />
        </div>
      )}
    </>
  );
}
