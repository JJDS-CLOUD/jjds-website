"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";

const spanPattern = [
  "lg:col-span-2 lg:row-span-2",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-1 lg:row-span-2",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-2 lg:row-span-1",
  "lg:col-span-1 lg:row-span-1",
  "lg:col-span-1 lg:row-span-2",
  "lg:col-span-2 lg:row-span-1",
];

export default function LiveJobGallery({ jobs }) {
  const [filter, setFilter] = useState("All");
  const [lightbox, setLightbox] = useState(null);
  const dialogRef = useRef(null);
  const lastFocused = useRef(null);
  const isOpen = lightbox !== null;
  const sectors = useMemo(() => ["All", ...Array.from(new Set(jobs.map((job) => job.sector)))], [jobs]);
  const items = useMemo(() => jobs.flatMap((job) => job.images.map((src, index) => ({ src, job, index }))), [jobs]);
  const filtered = useMemo(() => filter === "All" ? items : items.filter((item) => item.job.sector === filter), [items, filter]);

  useEffect(() => {
    if (!isOpen) return;
    lastFocused.current = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialogRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
      if (lastFocused.current instanceof HTMLElement) lastFocused.current.focus();
    };
  }, [isOpen]);

  const close = () => setLightbox(null);
  const next = () => setLightbox((current) => current === null ? null : (current + 1) % filtered.length);
  const prev = () => setLightbox((current) => current === null ? null : (current - 1 + filtered.length) % filtered.length);

  const onKeyDown = (event) => {
    if (event.key === "Escape") { event.preventDefault(); close(); return; }
    if (event.key === "ArrowRight") { event.preventDefault(); next(); return; }
    if (event.key === "ArrowLeft") { event.preventDefault(); prev(); return; }
    if (event.key === "Tab") {
      const focusables = dialogRef.current?.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
      if (!focusables || focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  };

  const active = lightbox === null ? null : filtered[lightbox];

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 border-b border-white/[0.08] pb-6">
        {sectors.map((sector) => (
          <button
            key={sector}
            type="button"
            aria-pressed={filter === sector}
            onClick={() => { setFilter(sector); setLightbox(null); }}
            className={`min-h-11 border px-4 font-mono text-[11px] font-medium uppercase tracking-[0.16em] transition ${filter === sector ? "border-[#2F8DFF] bg-[#005BFF] text-white" : "border-white/[0.12] text-slate-300 hover:border-[#2F8DFF]/60 hover:text-white"}`}
          >
            {sector}
          </button>
        ))}
        <span className="ml-auto font-mono text-[11px] uppercase tracking-[0.16em] text-slate-500">{filtered.length} photographs</span>
      </div>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:auto-rows-[190px] lg:grid-flow-dense lg:grid-cols-4">
        {filtered.map((item, index) => (
          <button
            key={`${item.src}-${index}`}
            type="button"
            onClick={() => setLightbox(index)}
            className={`group relative aspect-[4/3] overflow-hidden border border-white/[0.08] bg-[#0B1118] text-left lg:aspect-auto ${spanPattern[index % spanPattern.length]}`}
            aria-label={`Open photo ${index + 1} of ${filtered.length}: ${item.job.title}`}
          >
            <img
              src={item.src}
              alt={`${item.job.title} — ${item.job.location} project photograph ${item.index + 1}`}
              loading="lazy"
              width={1200}
              height={800}
              className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050A12] via-[#050A12]/10 to-transparent opacity-80 transition group-hover:opacity-100" />
            <div className="absolute inset-x-0 bottom-0 translate-y-2 p-4 opacity-0 transition duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#86C0F4]">{item.job.sector}</p>
              <p className="mt-1 font-display text-sm font-semibold leading-tight text-white sm:text-base">{item.job.title}</p>
              <p className="mt-1 text-xs text-slate-400">{item.job.location}</p>
            </div>
          </button>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-10 border border-white/[0.08] p-8 text-center text-slate-400">No project photographs in this category yet.</p>
      )}

      {active && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Project photo viewer"
          tabIndex={-1}
          onKeyDown={onKeyDown}
          className="lightbox"
        >
          <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#86C0F4]">{lightbox + 1} / {filtered.length}</p>
            <button type="button" onClick={close} aria-label="Close photo viewer" className="flex h-11 w-11 items-center justify-center border border-white/[0.12] text-xl text-white transition hover:border-[#2F8DFF] hover:bg-[#005BFF]">×</button>
          </div>
          <div className="relative flex flex-1 items-center justify-center gap-3 py-4">
            <button type="button" onClick={prev} aria-label="Previous photo" className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/[0.12] text-white transition hover:border-[#2F8DFF] hover:bg-[#005BFF]">←</button>
            <img src={active.src} alt={`${active.job.title} — ${active.job.location} project photograph ${active.index + 1}`} className="max-h-[72vh] max-w-full object-contain" />
            <button type="button" onClick={next} aria-label="Next photo" className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/[0.12] text-white transition hover:border-[#2F8DFF] hover:bg-[#005BFF]">→</button>
          </div>
          <div className="border-t border-white/[0.08] pt-4">
            <p className="font-display text-lg font-semibold text-white sm:text-xl">{active.job.title}</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-slate-400">{active.job.location} · {active.job.sector}</p>
          </div>
        </div>
      )}
    </div>
  );
}
