"use client";

import React, { useEffect, useId, useRef, useState } from "react";
import { seoPages } from "../data/services";

export const BRAND = {
  name: "JJDS INDUSTRIES",
  tagline: "Industrial installation and mechanical works",
  slogan:
    "Mechanical Installation • Structural Steel • Process Pipework • Shutdowns • Water & Wastewater • EPC Contractor Support",
  phone: "0427 626 101",
  email: "operations@jjdsindustries.com.au",
  owner: "James Burnett",
  abn: "39 700 250 157",
  acn: "700 250 157",
};

export const phoneClean = BRAND.phone.replaceAll(" ", "");

const menuGroups = [
  {
    label: "Services",
    items: [
      "/industrial-plant-installation",
      "/mechanical-installation-contractor",
      "/structural-steel-fabrication",
      "/process-pipework-australia",
      "/site-welding-australia",
      "/shutdown-contractors-australia",
      "/industrial-maintenance-australia",
      "/hseq-compliance",
    ]
      .map((path) => seoPages.find((page) => page.path === path))
      .filter(Boolean)
      .map((page) => ({
        label: page.navLabel,
        href: page.path,
        text: page.eyebrow,
      }))
      .concat([{ label: "All services", href: "/services", text: "Full capability index" }]),
  },
  {
    label: "Industries",
    items: [
      { label: "EPC Contractors", href: "/epc-contractor-support", text: "RFQ, install and compliance support" },
      { label: "Waste Processing", href: "/waste-processing-installation", text: "Depackers, pipework and plant works" },
      { label: "Water Treatment", href: "/water-treatment-installation", text: "Pumps, pipework and equipment install" },
      { label: "Remote Site Works", href: "/remote-site-works", text: "Regional and difficult access jobs" },
    ],
  },
  {
    label: "Company",
    items: [
      { label: "Why JJDS", href: "/#why", text: "How we work with clients and site teams" },
      { label: "Projects", href: "/projects", text: "Current project photography" },
      { label: "LIVE JOBS", href: "/live-job-library", text: "Current project photos" },
      { label: "Compliance", href: "/hseq-compliance", text: "SWMS, permits, records and handover" },
      { label: "Contact", href: "/#contact", text: "Send drawings, photos or an RFQ" },
    ],
  },
];

function DropdownMenu({ group }) {
  const [open, setOpen] = useState(false);
  const root = useRef(null);
  const trigger = useRef(null);
  const id = useId();
  useEffect(() => {
    if (!open) return;
    const dismiss = (event) => { if (!root.current?.contains(event.target)) setOpen(false); };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, [open]);
  return (
    <div ref={root} className="static" onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }} onKeyDown={(event) => {
      if (event.key === "Escape") { setOpen(false); trigger.current?.focus(); }
    }}>
      <button ref={trigger} type="button" aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)} className="inline-flex min-h-11 items-center gap-2 border border-white/[0.08] px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-slate-200 transition hover:border-[#2F8DFF]/60 hover:bg-white/[0.04]">
        {group.label}<span aria-hidden="true">{open ? "−" : "+"}</span>
      </button>
      <div id={id} hidden={!open} className="absolute right-0 top-full z-50 mt-2 max-h-[70vh] w-[360px] overflow-y-auto border border-white/[0.08] bg-[#0B1118] p-2 shadow-2xl">
        {group.items.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="block border-b border-white/[0.06] px-4 py-3 transition last:border-b-0 hover:bg-[#005BFF]">
            <span className="block font-display text-sm font-semibold text-white">{item.label}</span>
            <span className="mt-1 block text-xs leading-5 text-slate-400">{item.text}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [condensed, setCondensed] = useState(false);
  const menuButton = useRef(null);
  const root = useRef(null);
  const closeMenu = () => setMobileOpen(false);
  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (!mobileOpen) return;
    const dismiss = (event) => {
      if (event.type === "keydown" && event.key === "Escape") {
        setMobileOpen(false);
        menuButton.current?.focus();
      } else if (event.type === "pointerdown" && !root.current?.contains(event.target)) {
        setMobileOpen(false);
      }
    };
    document.addEventListener("keydown", dismiss);
    document.addEventListener("pointerdown", dismiss);
    return () => {
      document.removeEventListener("keydown", dismiss);
      document.removeEventListener("pointerdown", dismiss);
    };
  }, [mobileOpen]);
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header ref={root} className={`site-header ${condensed ? "is-condensed" : ""}`}>
        <div className="site-header-inner relative mx-auto flex max-w-[1600px] items-center justify-between gap-3 px-4 sm:px-6 lg:px-10">
          <a href="/" className="flex min-w-0 items-center gap-3" onClick={closeMenu}>
            <img src="/jjds-logo.png" alt="JJDS Industries" className="site-logo" />
            <div className="hidden sm:block">
              <p className="font-display text-sm font-semibold tracking-[0.12em] text-white sm:text-base">JJDS INDUSTRIES</p>
              <p className="mt-1 hidden font-mono text-[10px] uppercase tracking-[0.18em] text-slate-400 sm:block">Industrial installation & mechanical works</p>
            </div>
          </a>
          <div className="flex items-center gap-2 sm:gap-3">
            <nav aria-label="Main navigation" className="hidden items-center gap-2 xl:flex">
              {menuGroups.map((group) => <DropdownMenu key={group.label} group={group} />)}
            </nav>
            <a href="/projects" className="hidden min-h-11 items-center justify-center border border-white/[0.08] px-4 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-slate-200 transition hover:border-[#2F8DFF]/60 hover:bg-white/[0.04] sm:inline-flex">Projects</a>
            <a href="/#contact" className="jjds-primary hidden min-h-11 items-center justify-center px-5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white transition sm:inline-flex">Send RFQ</a>
            <button ref={menuButton} type="button" aria-label="Toggle navigation menu" aria-expanded={mobileOpen} aria-controls="mobile-navigation" onClick={() => setMobileOpen((open) => !open)} className="min-h-11 border border-white/20 px-4 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-white xl:hidden">{mobileOpen ? "Close" : "Menu"}</button>
          </div>
        </div>
        <nav id="mobile-navigation" hidden={!mobileOpen} aria-label="Mobile navigation" className="max-h-[calc(100svh-180px)] overflow-y-auto border-t border-white/[0.08] bg-[#050A12] px-4 py-4 xl:hidden">
          {menuGroups.map((group) => <div key={group.label} className="mb-5">
            <p className="mb-2 font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-[#86C0F4]">{group.label}</p>
            <div className="grid gap-2 sm:grid-cols-2">{group.items.map((item) => <a key={item.href + item.label} href={item.href} onClick={closeMenu} className="flex min-h-11 items-center border-b border-white/[0.08] px-2 py-3 text-sm text-white">{item.label}</a>)}</div>
          </div>)}
        </nav>
      </header>
    </>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#050A12] px-5 py-16 text-slate-300 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1500px]">
        <div className="chrome-rule" />
        <div className="mt-12 grid gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_0.8fr_0.8fr_0.9fr]">
          <div>
            <img src="/jjds-logo.png" alt="JJDS Industries" className="h-24 w-auto object-contain" loading="lazy" width={240} height={240} />
            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">Integrated industrial construction, mechanical installation, structural steel, process pipework, shutdown and maintenance support across Australia.</p>
          </div>
          <div>
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-[#86C0F4]">Capabilities</p>
            <div className="mt-5 grid gap-3 text-sm">
              {seoPages.slice(0, 8).map((page) => <a key={page.path} href={page.path} className="inline-flex min-h-11 items-center transition hover:text-[#99C8FF]">{page.navLabel}</a>)}
              <a href="/services" className="inline-flex min-h-11 items-center font-semibold text-white transition hover:text-[#99C8FF]">All 16 services →</a>
            </div>
          </div>
          <div>
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-[#86C0F4]">Company</p>
            <div className="mt-5 grid gap-3 text-sm">
              <a href="/#why" className="inline-flex min-h-11 items-center transition hover:text-[#99C8FF]">Why JJDS</a>
              <a href="/projects" className="inline-flex min-h-11 items-center transition hover:text-[#99C8FF]">Projects</a>
              <a href="/live-job-library" className="inline-flex min-h-11 items-center transition hover:text-[#99C8FF]">Live Job Library</a>
              <a href="/hseq-compliance" className="inline-flex min-h-11 items-center transition hover:text-[#99C8FF]">HSEQ & Quality</a>
              <a href="/#contact" className="inline-flex min-h-11 items-center transition hover:text-[#99C8FF]">Request a Quote</a>
            </div>
          </div>
          <div>
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-[#86C0F4]">Contact</p>
            <div className="mt-5 grid gap-3 text-sm">
              <a href={`tel:${phoneClean}`} className="inline-flex min-h-11 items-center transition hover:text-[#99C8FF]">{BRAND.phone}</a>
              <a href={`mailto:${BRAND.email}`} className="inline-flex min-h-11 items-center break-all transition hover:text-[#99C8FF]">{BRAND.email}</a>
              <p>Australia</p>
              <p>Nationwide mobilisation</p>
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-white/[0.08] pt-6 font-mono text-[10px] uppercase tracking-[0.16em] text-slate-500 md:flex-row md:justify-between">
          <p>© 2026 {BRAND.name}. All rights reserved.</p>
          <p>JJDS Industries Pty Ltd • ABN {BRAND.abn} • ACN {BRAND.acn}</p>
        </div>
      </div>
    </footer>
  );
}

export function MobileButtons() {
  return (
    <div className="mobile-cta fixed inset-x-0 bottom-0 z-50 grid grid-cols-2 border-t border-white/[0.08] bg-[#050A12]/95 backdrop-blur md:hidden">
      <a href={`tel:${phoneClean}`} className="flex min-h-14 items-center justify-center bg-[#005BFF] px-4 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-white">Call JJDS</a>
      <a href={`sms:${phoneClean}?&body=${encodeURIComponent("Hi JJDS, I would like to enquire about a job.")}`} className="flex min-h-14 items-center justify-center border-l border-white/[0.08] px-4 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-white">SMS JJDS</a>
    </div>
  );
}

export function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const scrollTop = () => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  };
  return (
    <button type="button" aria-label="Back to top" onClick={scrollTop} className={`back-to-top flex h-11 w-11 items-center justify-center border border-white/[0.12] bg-[#0B1118] font-mono text-sm text-white shadow-2xl transition hover:border-[#2F8DFF] hover:bg-[#005BFF] ${visible ? "is-visible" : ""}`}>↑</button>
  );
}
