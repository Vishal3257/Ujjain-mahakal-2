"use client";

import { useState } from "react";
import { X, Maximize2 } from "lucide-react";
import { useLanguage } from "./LanguageContext";
import { GALLERY_PHOTOS, GALLERY_VIDEOS } from "@/data/siteData";

interface ActivePhoto {
  src: string;
  alt: string;
  title: string;
}

export default function MediaGallery() {
  const [filter, setFilter] = useState<"all" | "photos" | "videos">("all");
  const [activePhoto, setActivePhoto] = useState<ActivePhoto | null>(null);
  const { lang, t } = useLanguage();
  const isEn = lang === "en";

  return (
    <div className="w-full max-w-full min-w-0 space-y-5">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {[
          { id: "all", label: t.tabAll },
          { id: "photos", label: t.tabPhotos },
          { id: "videos", label: t.tabVideos },
        ].map((btn) => (
          <button
            key={btn.id}
            type="button"
            onClick={() => setFilter(btn.id as "all" | "photos" | "videos")}
            className={`rounded-md px-4 py-1.5 text-xs font-bold transition sm:text-sm ${
              filter === btn.id
                ? "bg-[#7A0C0C] text-amber-200"
                : "border border-amber-400 bg-white text-[#5A0707] hover:bg-amber-50"
            }`}
          >
            {btn.label}
          </button>
        ))}
      </div>

      {(filter === "all" || filter === "photos") && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_PHOTOS.map((photo) => {
            const title = isEn ? photo.enTitle : photo.hiTitle;
            return (
              <div
                key={photo.id}
                onClick={() => setActivePhoto({ src: photo.src, alt: photo.alt, title })}
                className="group cursor-pointer overflow-hidden rounded-xl border border-amber-400 bg-white shadow-sm"
              >
                <div className="relative h-56 w-full overflow-hidden bg-amber-100">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/images/hero-temple.jpg";
                    }}
                    className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-105"
                  />
                  <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-black/70 px-2 py-1 text-[11px] font-bold text-amber-200">
                    <Maximize2 className="h-3 w-3" />
                    {isEn ? "Full View" : "पूरा देखें"}
                  </span>
                </div>
                <div className="bg-[#FFF8E7] px-3 py-2 text-center text-xs font-extrabold text-[#5A0707] sm:text-sm">
                  {title}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {(filter === "all" || filter === "videos") && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_VIDEOS.map((vid) => (
            <div
              key={vid.id}
              className="overflow-hidden rounded-xl border border-amber-400 bg-white shadow-sm"
            >
              <div className="aspect-video w-full bg-black">
                <video
                  src={vid.src}
                  poster={vid.poster}
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-contain"
                />
              </div>
              <div className="bg-[#FFF8E7] px-3 py-2 text-center text-xs font-extrabold text-[#5A0707] sm:text-sm">
                {isEn ? vid.enTitle : vid.hiTitle}
              </div>
            </div>
          ))}
        </div>
      )}

      {activePhoto && (
        <div
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-xl border-2 border-amber-400 bg-[#FFFBF2]"
          >
            <div className="flex items-center justify-between bg-[#5A0707] px-4 py-2 text-amber-100">
              <span className="text-xs font-bold sm:text-sm">{activePhoto.title}</span>
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                className="inline-flex items-center gap-1 rounded bg-amber-500/20 px-2 py-1 text-xs font-bold text-amber-200"
              >
                <X className="h-4 w-4" />
                <span>{isEn ? "Close" : "बंद करें"}</span>
              </button>
            </div>
            <div className="flex max-h-[75vh] items-center justify-center bg-stone-950 p-3">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                className="max-h-[70vh] w-auto max-w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}