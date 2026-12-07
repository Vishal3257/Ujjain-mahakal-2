"use client";

import { useEffect, useState } from "react";
import { X, Maximize2 } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import {
  GALLERY_PHOTOS,
  GALLERY_VIDEOS,
  YOUTUBE_URL,
  INSTAGRAM_URL,
} from "@/data/siteData";

interface ActivePhoto {
  src: string;
  alt: string;
  title: string;
}

function YoutubeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 shrink-0" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function GalleryPage() {
  const [filter, setFilter] = useState<"all" | "photos" | "videos">("all");
  const [activePhoto, setActivePhoto] = useState<ActivePhoto | null>(null);
  const { lang, t } = useLanguage();
  const isEn = lang === "en";

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePhoto(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="mx-auto w-full max-w-6xl min-w-0 space-y-6 overflow-x-hidden px-3 pt-4 sm:px-4">
      {/* Clear & Sharp Top Banner */}
      <section
        className="relative w-full max-w-full min-w-0 overflow-hidden rounded-xl border border-[#DFB978] bg-[#4A0606] bg-cover bg-center p-5 text-center text-white shadow-lg sm:p-9"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(25,4,4,0.22) 0%, rgba(25,4,4,0.46) 50%, rgba(25,4,4,0.22) 100%), url('/images/hero-temple.jpg')",
        }}
      >
        <div className="relative z-10 mx-auto max-w-2xl min-w-0 space-y-1.5">
          <div className="flex items-center justify-center gap-2 text-amber-300 drop-shadow-[0_2px_4px_rgba(0,0,0,0.85)]">
            <span className="h-[1px] w-10 bg-amber-300/90 sm:w-12" />
            <span className="text-lg font-bold">ॐ</span>
            <span className="h-[1px] w-10 bg-amber-300/90 sm:w-12" />
          </div>

          <h1 className="break-words text-3xl font-extrabold tracking-wide text-white drop-shadow-[0_3px_8px_rgba(0,0,0,0.9)] sm:text-5xl">
            {t.galleryPageTitle}
          </h1>

          <p className="break-words text-sm font-bold italic text-amber-200 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)] sm:text-base">
            {t.galleryPageSub}
          </p>

          <div className="pt-1">
            <span className="inline-block max-w-full break-words rounded-md border border-amber-300/85 bg-gradient-to-r from-[#8A1212]/95 via-[#680909]/95 to-[#8A1212]/95 px-4 py-1 text-xs font-extrabold text-[#FFE7A3] shadow-md sm:px-5 sm:text-sm">
              {t.galleryPageMotto}
            </span>
          </div>
        </div>
      </section>

      {/* Filter Tabs + Social Buttons */}
      <div className="flex min-w-0 flex-wrap items-center justify-center gap-2 sm:gap-2.5">
        {[
          { id: "all", label: t.tabAll },
          { id: "photos", label: t.tabPhotos },
          { id: "videos", label: t.tabVideos },
        ].map((btn) => (
          <button
            key={btn.id}
            type="button"
            onClick={() => setFilter(btn.id as "all" | "photos" | "videos")}
            className={`max-w-full rounded-md px-3.5 py-1.5 text-xs font-bold shadow-sm transition sm:px-4 sm:text-sm ${
              filter === btn.id
                ? "bg-[#7A0C0C] text-amber-200"
                : "border border-amber-400 bg-white text-[#5A0707] hover:bg-amber-50"
            }`}
          >
            {btn.label}
          </button>
        ))}

        <a
          href={YOUTUBE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex max-w-full items-center gap-1.5 rounded-md bg-red-700 px-3.5 py-1.5 text-xs font-bold text-white shadow hover:bg-red-600 sm:text-sm"
        >
          <YoutubeIcon />
          <span>YouTube</span>
        </a>

        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex max-w-full items-center gap-1.5 rounded-md bg-pink-700 px-3.5 py-1.5 text-xs font-bold text-white shadow hover:bg-pink-600 sm:text-sm"
        >
          <InstagramIcon />
          <span>Instagram</span>
        </a>
      </div>

      {/* Photos Grid */}
      {(filter === "all" || filter === "photos") && (
        <section className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_PHOTOS.map((photo) => {
            const title = isEn ? photo.enTitle : photo.hiTitle;
            const isExtraPanditPhoto = photo.src.includes("gallery-extra-");

            return (
              <div
                key={photo.id}
                onClick={() =>
                  setActivePhoto({
                    src: photo.src,
                    alt: photo.alt,
                    title,
                  })
                }
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActivePhoto({
                      src: photo.src,
                      alt: photo.alt,
                      title,
                    });
                  }
                }}
                className="group w-full max-w-full min-w-0 cursor-pointer overflow-hidden rounded-xl border border-amber-400 bg-white shadow-sm transition hover:border-[#7D1010] hover:shadow-md"
              >
                <div className="relative h-60 w-full overflow-hidden bg-[#FFF6E5]">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "/images/hero-temple.jpg";
                    }}
                    className={`block h-full w-full max-w-full transition duration-300 group-hover:scale-[1.02] ${
                      isExtraPanditPhoto
                        ? "object-contain p-1"
                        : "object-cover object-center"
                    }`}
                  />
                  <span className="pointer-events-none absolute bottom-2 right-2 inline-flex items-center gap-1 rounded bg-black/70 px-2 py-1 text-[11px] font-bold text-amber-200">
                    <Maximize2 className="h-3 w-3" />
                    {isEn ? "Full View" : "पूरा देखें"}
                  </span>
                </div>
                <div className="break-words bg-gradient-to-r from-[#FFFDF7] to-[#FFF1CE] px-3 py-2 text-center text-xs font-extrabold text-[#5A0707] sm:text-sm">
                  ✦ {title} ✦
                </div>
              </div>
            );
          })}
        </section>
      )}

      {/* Videos Grid — No Autoplay or Loop, Clean Fit */}
      {(filter === "all" || filter === "videos") && (
        <section className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_VIDEOS.map((vid) => (
            <div
              key={vid.id}
              className="w-full max-w-full min-w-0 overflow-hidden rounded-xl border border-amber-400 bg-white shadow-sm"
            >
              <div className="relative aspect-video w-full max-w-full overflow-hidden bg-black">
                <video
                  src={vid.src}
                  poster={vid.poster}
                  controls
                  playsInline
                  preload="metadata"
                  className="block h-full w-full max-w-full object-contain bg-black"
                />
                <span className="pointer-events-none absolute right-2 top-2 rounded bg-black/75 px-2 py-0.5 text-[11px] font-bold text-amber-200">
                  {vid.duration}
                </span>
              </div>
              <div className="break-words bg-gradient-to-r from-[#FFFDF7] to-[#FFF1CE] px-3 py-2.5 text-center text-xs font-extrabold text-[#5A0707] sm:text-sm">
                ✦ {isEn ? vid.enTitle : vid.hiTitle} ✦
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Bottom Sacred Quote */}
      <div className="w-full max-w-full min-w-0 overflow-hidden rounded-xl border border-amber-400 bg-[#FFF5DF] p-4 text-center">
        <p className="break-words text-xs font-extrabold text-[#5A0707] sm:text-sm">
          {t.galleryQuote}
        </p>
        <div className="mt-1 break-words text-xs font-semibold text-amber-900">
          — {t.heroPanditName}
        </div>
      </div>

      {/* Full Photo Lightbox Modal */}
      {activePhoto && (
        <div
          onClick={() => setActivePhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border-2 border-amber-400 bg-[#FFFBF2] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-amber-300 bg-[#5A0707] px-4 py-2.5 text-amber-100">
              <span className="break-words text-xs font-bold sm:text-sm">
                {activePhoto.title}
              </span>
              <button
                type="button"
                onClick={() => setActivePhoto(null)}
                aria-label="Close full photo"
                className="inline-flex items-center gap-1 rounded-md bg-amber-500/20 px-2.5 py-1 text-xs font-bold text-amber-200 hover:bg-amber-500/35"
              >
                <X className="h-4 w-4" />
                <span>{isEn ? "Close" : "बंद करें"}</span>
              </button>
            </div>

            <div className="flex flex-1 items-center justify-center overflow-auto bg-stone-950/95 p-2 sm:p-4">
              <img
                src={activePhoto.src}
                alt={activePhoto.alt}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "/images/hero-temple.jpg";
                }}
                className="max-h-[75vh] w-auto max-w-full rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}