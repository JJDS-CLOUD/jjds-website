"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { seoPages } from "../data/services";
import { liveJobs } from "../data/live-jobs";
import { BRAND, phoneClean, Header, Footer, MobileButtons, BackToTop } from "./SiteChrome";
import LiveJobGallery from "./LiveJobGallery";

const latestProjectImages = [
  "/live-jobs/20261111_072319296_iOS.jpg",
  "/live-jobs/20261110_043125363_iOS.jpg",
  "/live-jobs/20261111_034035600_iOS.jpg",
  "/live-jobs/20261110_043050702_iOS.jpg",
  "/live-jobs/IMG_7819.jpg",
  "/live-jobs/IMG_7818.jpg",
  "/live-jobs/IMG_7817.jpg",
  "/live-jobs/IMG_7816.jpg",
  "/live-jobs/IMG_7814.jpg",
  "/live-jobs/IMG_7813.jpg",
  "/live-jobs/IMG_7812.jpg",
  "/live-jobs/IMG_7811.jpg",
  "/live-jobs/IMG_7806.jpg",
  "/live-jobs/IMG_7805.jpg",
  "/live-jobs/IMG_7795.jpg",
  "/live-jobs/IMG_7794.jpg",
  "/live-jobs/IMG_7792.jpg",
];

const serviceImage = (index) => latestProjectImages[index % latestProjectImages.length];

const capabilityPaths = ["/industrial-plant-installation", "/mechanical-installation-contractor", "/process-pipework-australia", "/structural-steel-fabrication", "/shutdown-contractors-australia", "/hseq-compliance"];

const capabilityCards = [
  ["01", "Plant installation", "Installation of process equipment, skids, conveyors, pumps, tanks and associated plant."],
  ["02", "Mechanical works", "Equipment assembly, alignment, upgrades, modifications and commissioning support."],
  ["03", "Process pipework", "Stainless steel, carbon steel and HDPE pipework, supports, testing and site installation."],
  ["04", "Structural steel", "Platforms, support frames, pipe racks, stairs, handrails and site modifications."],
  ["05", "Shutdowns and maintenance", "Planned shutdown work, repairs, replacements, plant upgrades and breakdown support."],
  ["06", "Site documentation", "SWMS, ITPs, permits, inspections, progress records and handover documentation."],
];

const industries = [
  "Waste processing & recycling", "Water treatment & pump stations", "Industrial manufacturing", "Civil infrastructure", "Councils & public assets", "Remote and regional projects", "EPC contractors", "Consulting engineers", "Shutdown and maintenance works"
];

const tierProof = [
  { title: "Safe, organised work", text: "SWMS, permits, pre-starts and site records are prepared for the job and kept current while the work is underway." },
  { title: "Experienced supervision", text: "Practical site supervision with a focus on access, sequencing, lifts, shutdowns, modifications and getting the job built." },
  { title: "One contractor, broad capability", text: "Mechanical installation, structural steel, pipework, field welding and associated site works can be coordinated through one team." },
  { title: "Clear communication", text: "Straight answers on scope, inclusions, exclusions, changes, progress and what is needed next." },
];

const deliverySteps = [
  ["01", "Review the job", "We review the drawings, scope, access, interfaces and programme before work starts."],
  ["02", "Plan the work", "We set the sequence, labour, plant, materials, permits and documentation required for the job."],
  ["03", "Mobilise", "Supervision, trades, tools and site requirements are organised before arriving on site."],
  ["04", "Install", "The work is carried out with day-to-day coordination around other trades and site conditions."],
  ["05", "Check the work", "Inspections, testing, defects and commissioning items are worked through as the job progresses."],
  ["06", "Hand over", "Completion records, marked-up information and outstanding items are closed out with the client."],
];

const trustStats = [
  ["Australia-wide", "Project mobilisation"],
  ["Mechanical", "Plant and equipment installation"],
  ["Structural", "Steel and access works"],
  ["Process", "Pipework and site systems"],
];

const complianceItems = [
  "Project-specific SWMS and risk controls",
  "Inspection and Test Plans where required",
  "Permits, pre-starts and daily site records",
  "Material and weld records where required",
  "Progress photos and job reporting",
  "Defect closeout and handover records",
];

const galleryImages = [
  { src: latestProjectImages[0], alt: "JJDS Industries industrial plant installation", label: "Plant installation" },
  { src: latestProjectImages[1], alt: "JJDS Industries mechanical installation works", label: "Mechanical works" },
  { src: latestProjectImages[2], alt: "JJDS Industries structural steel installation", label: "Structural steel" },
  { src: latestProjectImages[3], alt: "JJDS Industries process pipework installation", label: "Process pipework" },
  { src: latestProjectImages[4], alt: "JJDS Industries shutdown support works", label: "Shutdown support" },
  { src: latestProjectImages[5], alt: "JJDS Industries site fabrication works", label: "Site fabrication" },
  { src: latestProjectImages[6], alt: "JJDS Industries plant upgrade works", label: "Plant upgrade" },
  { src: latestProjectImages[7], alt: "JJDS Industries project delivery", label: "Project delivery" },
];

const totalProjectPhotos = liveJobs.reduce((total, job) => total + job.images.length, 0);

const heroStats = [
  { value: seoPages.length, label: "Specialist service lines" },
  { value: totalProjectPhotos, label: "Project photographs" },
  { value: liveJobs.length, label: "Live project feeds" },
  { value: deliverySteps.length, label: "Delivery stages" },
];

const capabilityTicker = [
  "Mechanical installation",
  "Structural steel",
  "Process pipework",
  "Shutdowns",
  "Plant upgrades",
  "Water treatment",
  "Waste processing",
  "EPC contractor support",
];

function SectionLabel({ children, light = false }) {
  return (
    <div className="flex items-center gap-3">
      <span className={`h-px w-9 ${light ? "bg-gradient-to-r from-[#D8DEE5] to-[#2F8DFF]" : "bg-gradient-to-r from-[#7B8794] to-[#005BFF]"}`} />
      <p className={`font-mono text-[11px] font-medium uppercase tracking-[0.22em] ${light ? "text-[#BFC8D2]" : "text-[#86C0F4]"}`}>{children}</p>
    </div>
  );
}

function SectionIntro({ number, label, title, lede, ratio = "7/5", light = false }) {
  const grid = ratio === "5/7" ? "lg:grid-cols-[0.8fr_1.2fr]" : "lg:grid-cols-[1.2fr_0.8fr]";
  return (
    <div>
      <div className="flex items-center gap-4">
        <span className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#86C0F4]">{number}</span>
        <span className="h-px flex-1 bg-white/[0.08]" />
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-[#86C0F4]">{label}</span>
      </div>
      <div className={`mt-8 grid gap-8 ${grid} lg:items-end`}>
        <h2 className={`font-display text-[clamp(2.4rem,5vw,4.8rem)] font-semibold leading-[0.92] tracking-[-0.035em] ${light ? "text-white" : "text-white"}`}>
          {title}
        </h2>
        {lede ? <p className="measure text-base leading-7 text-slate-400 sm:text-lg sm:leading-8">{lede}</p> : null}
      </div>
    </div>
  );
}

function GradientButton({ href, children, className = "", onClick }) {
  return <a href={href} onClick={onClick} className={`jjds-primary inline-flex min-h-12 items-center justify-center px-6 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-white transition ${className}`}>{children}</a>;
}

function GhostButton({ href, children, className = "", onClick }) {
  return <a href={href} onClick={onClick} className={`jjds-secondary inline-flex min-h-12 items-center justify-center px-6 font-mono text-[11px] font-medium uppercase tracking-[0.16em] transition ${className}`}>{children}</a>;
}

function Reveal({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") { setVisible(true); return; }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { setVisible(true); observer.disconnect(); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${visible ? "is-visible" : ""} ${className}`} style={{ "--reveal-delay": `${delay}ms` }}>{children}</div>;
}

function CountUp({ value, suffix = "" }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setDisplay(value); return; }
    let frame = 0;
    let started = false;
    const run = () => {
      if (started) return;
      started = true;
      const duration = 1100;
      const start = performance.now();
      const tick = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(Math.round(value * eased));
        if (progress < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { run(); observer.disconnect(); } });
    }, { threshold: 0.4 });
    observer.observe(node);
    return () => { observer.disconnect(); if (frame) cancelAnimationFrame(frame); };
  }, [value]);
  return <span ref={ref} className="tabular">{display.toLocaleString("en-AU")}{suffix}</span>;
}

function EnquiryForm({ compact = false, light = false, pageTitle = "Website enquiry" }) {
  const id = useId();
  const [form, setForm] = useState({ name: "", contact: "", location: "", message: "" });
  const [status, setStatus] = useState("");
  const body = useMemo(() => `Name / Company: ${form.name}\nEmail / Phone: ${form.contact}\nProject Location: ${form.location}\n\nJob Details:\n${form.message}`, [form]);
  const mailtoLink = `mailto:${BRAND.email}?subject=${encodeURIComponent(pageTitle + " - JJDS Industries")}&body=${encodeURIComponent(body)}`;
  const update = (field) => (event) => { setForm({ ...form, [field]: event.target.value }); setStatus(""); };
  const copyEnquiry = async () => {
    try {
      await navigator.clipboard.writeText(`To: ${BRAND.email}\nSubject: ${pageTitle}\n\n${body}`);
      setStatus("Enquiry copied. Paste it into your email and send it to JJDS.");
    } catch { setStatus("Copy is unavailable. Select your details and email " + BRAND.email + "."); }
  };
  const fieldClass = `w-full border-b px-0 py-4 outline-none placeholder:text-slate-500 focus:border-[#2F8DFF] ${light ? "border-white/12 bg-white text-slate-950" : "border-white/20 bg-transparent text-white"}`;
  const labelClass = `grid gap-2 text-sm font-medium ${light ? "text-slate-700" : "text-slate-200"}`;
  return (
    <form className="enquiry-form py-2" onSubmit={(event) => {
      event.preventDefault(); window.location.href = mailtoLink;
      setStatus("Your email app should open with these details. Attach any drawings or photos, then send the email. If nothing opens, copy your enquiry below.");
    }}>
      <p className={`font-mono text-[10px] font-medium uppercase tracking-[0.24em] ${light ? "text-[#005BFF]" : "text-[#86C0F4]"}`}>Project enquiry</p>
      <h3 className={`mt-2 font-display text-3xl font-semibold tracking-[-0.03em] ${light ? "text-slate-950" : "text-white"}`}>Tell us about the job</h3>
      <p className={`mt-3 text-sm leading-6 ${light ? "text-slate-500" : "text-slate-300"}`}>This prepares an email in your email app. Add drawings or photos before sending.</p>
      <noscript><p className="my-4">To enquire, <a className="underline" href={`mailto:${BRAND.email}`}>email {BRAND.email}</a> or call {BRAND.phone}.</p><style>{`.enquiry-form .enquiry-fields { display: none; }`}</style></noscript>
      <div className="enquiry-fields mt-6 grid gap-4">
        {[
          ["name", "Name / company", "name", true],
          ["contact", "Email or phone", "email", true],
          ["location", "Project location", "address-level2", false],
        ].map(([field, label, autoComplete, required]) => (
          <label key={field} htmlFor={id + field} className={labelClass}>
            {label}{required ? " *" : " (optional)"}
            <input id={id + field} name={field} autoComplete={autoComplete} required={required} maxLength={150} className={fieldClass} value={form[field]} onChange={update(field)} />
          </label>
        ))}
        <label htmlFor={id + "message"} className={labelClass}>
          Job details *
          <textarea id={id + "message"} name="message" required maxLength={2000} className={fieldClass + " min-h-32"} placeholder="Scope, timing and anything we need to know" value={form.message} onChange={update("message")} />
        </label>
        <button type="submit" className="min-h-12 bg-[#005BFF] px-6 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-white transition hover:bg-[#003C8F]">Prepare enquiry email →</button>
        <button type="button" onClick={copyEnquiry} className={`min-h-11 border px-4 py-3 font-mono text-[11px] font-medium uppercase tracking-[0.14em] ${light ? "border-white/12 text-slate-950 hover:bg-slate-100" : "border-white/25 text-white hover:bg-white/10"}`}>Copy enquiry instead</button>
        <p role="status" aria-live="polite" className={`text-sm leading-6 ${light ? "text-[#005BFF]" : "text-[#C9E3FF]"}`}>{status}</p>
        <p className="break-words text-xs leading-5 text-slate-400">Or email <a href={`mailto:${BRAND.email}`} className="underline">{BRAND.email}</a>. Your enquiry is sent only when you send the email.</p>
      </div>
    </form>
  );
}

function ServicesIndex() {
  const [active, setActive] = useState(0);
  const current = seoPages[active] || seoPages[0];
  return (
    <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
      <div className="min-w-0 border-t border-white/[0.08]">
        {seoPages.map((page, index) => (
          <a
            key={page.path}
            href={page.path}
            onMouseEnter={() => setActive(index)}
            onFocus={() => setActive(index)}
            className={`service-row group grid grid-cols-[40px_1fr_auto] items-center gap-4 border-b border-white/[0.08] py-5 sm:grid-cols-[56px_1fr_auto] ${active === index ? "is-active" : ""}`}
          >
            <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-slate-500">{String(index + 1).padStart(2, "0")}</span>
            <span className="min-w-0">
              <span className="flex items-center gap-3">
                <img src={serviceImage(index)} alt={`${page.title} project photography`} loading="lazy" width={96} height={72} className="service-thumb h-12 w-16 object-cover lg:hidden" />
                <span className="font-display text-xl font-semibold leading-tight tracking-[-0.02em] text-white sm:text-2xl">{page.navLabel}</span>
              </span>
              <span className="mt-1 block text-sm leading-6 text-slate-400">{page.eyebrow}</span>
            </span>
            <span className="font-mono text-sm text-[#86C0F4] transition group-hover:translate-x-1">→</span>
          </a>
        ))}
      </div>
      <div className="hidden lg:block">
        <div className="sticky top-28">
          <div className="panel-glow relative aspect-[4/5] overflow-hidden border border-white/[0.08]">
            <img src={serviceImage(active)} alt={`${current.title} project photography`} loading="lazy" width={900} height={1125} className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050A12] via-[#050A12]/10 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#86C0F4]">{current.eyebrow}</p>
              <p className="mt-2 font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-white">{current.title}</p>
            </div>
          </div>
          <p className="mt-4 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">Hover or focus a row to preview</p>
        </div>
      </div>
    </div>
  );
}

function ProcessSteps({ steps }) {
  const ref = useRef(null);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setProgress(1); return; }
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const viewport = window.innerHeight;
      const passed = viewport * 0.82 - rect.top;
      const total = rect.height + viewport * 0.35;
      setProgress(Math.max(0, Math.min(1, passed / total)));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (frame) cancelAnimationFrame(frame); };
  }, []);
  return (
    <div ref={ref} className="relative mt-10 pl-8 sm:pl-12">
      <div className="absolute left-[7px] top-0 h-full w-px bg-white/[0.08] sm:left-[11px]" />
      <div className="absolute left-[7px] top-0 w-px bg-gradient-to-b from-[#66BFFF] to-[#005BFF] sm:left-[11px]" style={{ height: `${progress * 100}%` }} />
      <ol className="grid gap-8">
        {steps.map(([num, title, text]) => (
          <li key={num} className="relative">
            <span className="absolute -left-8 top-1.5 flex h-4 w-4 items-center justify-center rounded-full border border-[#2F8DFF] bg-[#050A12] sm:-left-12" />
            <div className="grid gap-2 sm:grid-cols-[56px_1fr]">
              <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#86C0F4]">{num}</span>
              <div>
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-white">{title}</h3>
                <p className="mt-2 max-w-[60ch] text-sm leading-6 text-slate-400">{text}</p>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function HomePage() {
  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    ["overview", "Overview"],
    ["capabilities", "Capabilities"],
    ["industries", "Industries"],
    ["why", "Why JJDS"],
    ["contact", "Contact"],
  ];

  useEffect(() => {
    const syncSection = () => {
      const aliases = { services: "capabilities", "tier-ready": "why", gallery: "overview", compliance: "why" };
      const hash = window.location.hash.slice(1);
      const section = aliases[hash] || hash;
      setActiveTab(["overview", "capabilities", "industries", "why", "contact"].includes(section) ? section : "overview");
    };
    syncSection();
    window.addEventListener("hashchange", syncSection);
    return () => window.removeEventListener("hashchange", syncSection);
  }, []);

  useEffect(() => {
    if (!window.location.hash) return;
    document.getElementById(activeTab)?.scrollIntoView({ block: "start" });
  }, [activeTab]);

  return (
    <>
      <Header />
      <noscript><style>{`[data-home-panel][hidden] { display: block !important; } [data-home-panel] + [data-home-panel] { margin-top: 3rem; }`}</style></noscript>
      <main id="main-content" tabIndex={-1} className="min-h-screen bg-[#050A12] text-white">
        <section className="relative isolate overflow-hidden border-b border-white/[0.08]">
          <Image
            fill priority sizes="100vw"
            src={latestProjectImages[0]}
            alt="JJDS Industries industrial installation project"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,10,18,0.97)_0%,rgba(5,10,18,0.86)_42%,rgba(5,10,18,0.30)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(5,10,18,0.96)_0%,rgba(5,10,18,0.18)_48%,rgba(5,10,18,0.08)_100%)]" />
          <div className="absolute inset-0 blueprint-grid opacity-40" />
          <div className="relative mx-auto flex min-h-[620px] max-w-[1600px] flex-col justify-center px-5 py-20 sm:px-8 md:px-12 lg:min-h-[760px] lg:px-16">
            <SectionLabel light>INTEGRATED INDUSTRIAL DELIVERY</SectionLabel>
            <h1 className="hero-title mt-7 max-w-5xl text-[clamp(3.5rem,9vw,7.5rem)] font-semibold tracking-[-0.04em] text-white">
              <span className="hero-line"><span style={{ "--line-delay": "80ms" }}>Industrial work.</span></span>
              <span className="hero-line"><span style={{ "--line-delay": "180ms" }}>Delivered</span></span>
              <span className="hero-line"><span style={{ "--line-delay": "280ms" }} className="chrome-text">properly.</span></span>
            </h1>
            <p className="measure mt-7 text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              Mechanical installation, structural steel, process pipework, shutdowns and industrial plant delivery — built around practical site execution.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <GradientButton href="/#contact">Send us the scope</GradientButton>
              <GhostButton href={`tel:${phoneClean}`}>Call {BRAND.phone}</GhostButton>
            </div>
          </div>
          <div className="relative border-t border-white/[0.08] bg-[#050A12]/80 backdrop-blur-sm">
            <div className="mx-auto grid max-w-[1600px] grid-cols-2 lg:grid-cols-4">
              {heroStats.map((stat) => (
                <div key={stat.label} className="border-b border-white/[0.08] px-5 py-6 sm:px-8 lg:border-b-0 lg:border-r lg:border-white/[0.08]">
                  <p className="font-display text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl"><CountUp value={stat.value} /></p>
                  <p className="mt-2 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-slate-400">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="marquee border-t border-white/[0.08] bg-[#050A12] py-3">
            <div className="marquee-track">
              {[...capabilityTicker, ...capabilityTicker].map((item, index) => (
                <span key={`${item}-${index}`} className="flex items-center font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-slate-400" aria-hidden={index >= capabilityTicker.length ? "true" : undefined}>
                  {item}<span className="mx-4 text-[#2F8DFF]">/</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="border-b border-white/[0.08] bg-[#08111E]">
          <div className="mx-auto max-w-[1600px] overflow-x-auto px-4 sm:px-6 lg:px-10">
            <nav aria-label="Homepage sections" className="flex min-w-max">
              {tabs.map(([id, label]) => (
                <a
                  key={id}
                  href={`/#${id}`}
                  aria-current={activeTab === id ? "location" : undefined}
                  onClick={() => setActiveTab(id)}
                  className={`inline-flex min-h-16 items-center border-b-2 px-5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] transition sm:px-7 ${
                    activeTab === id
                      ? "border-[#2F8DFF] text-white"
                      : "border-transparent text-slate-400 hover:text-white"
                  }`}
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>
        </section>

        <section className="bg-[#0B1118] text-white">
          <div className="mx-auto max-w-[1500px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-[120px]">
            <section id="overview" data-home-panel hidden={activeTab !== "overview"} aria-label="Overview">
              <Reveal>
                <SectionIntro number="01" label="OVERVIEW" title="Built for industrial site work." lede="Mechanical, structural and process scopes coordinated through one site team." ratio="7/5" />
              </Reveal>
              <div className="mt-12 border-t border-white/[0.08]">
                {[
                  ["01", "Mechanical", "Plant and equipment installation, alignment, upgrades and modifications."],
                  ["02", "Structural", "Platforms, support steel, pipe racks, stairs, handrails and site modifications."],
                  ["03", "Process", "Stainless, carbon steel and HDPE pipework with supports, tie-ins and testing support."],
                  ["04", "Shutdowns", "Planned shutdown work, repairs, replacements and critical-path installation."],
                ].map(([n, t, x], index) => (
                  <Reveal key={n} delay={index * 70}>
                    <div className="grid gap-3 border-b border-white/[0.08] py-6 sm:grid-cols-[56px_200px_1fr] sm:gap-6">
                      <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-slate-500">{n}</span>
                      <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-white">{t}</h3>
                      <p className="max-w-[60ch] text-sm leading-6 text-slate-400">{x}</p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <div className="relative mt-16 -mx-5 overflow-hidden border-y border-white/[0.08] sm:-mx-8 lg:-mx-12">
                <div className="relative h-[420px] sm:h-[520px]">
                  <img src={latestProjectImages[1]} alt="JJDS Industries mechanical installation project" loading="lazy" width={1600} height={900} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050A12] via-[#050A12]/20 to-transparent" />
                </div>
                <div className="panel-glow absolute bottom-5 left-5 right-5 border border-white/[0.08] p-6 sm:bottom-8 sm:left-8 sm:right-auto sm:max-w-sm">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#86C0F4]">On site now</p>
                  <p className="mt-3 font-display text-3xl font-semibold leading-tight tracking-[-0.03em] text-white">{totalProjectPhotos} project photographs</p>
                  <p className="mt-2 text-sm leading-6 text-slate-400">Current JJDS installation, fabrication and site delivery work.</p>
                </div>
              </div>

              <div className="mt-16">
                <SectionLabel light>Project photography</SectionLabel>
                <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {galleryImages.map((photo, index) => (
                    <Reveal key={photo.src} delay={index * 60}>
                      <figure className="group relative aspect-[4/3] overflow-hidden border border-white/[0.08] bg-[#08111E]">
                        <img src={photo.src} alt={photo.alt} loading="lazy" width={1200} height={900} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#050A12]/80 via-transparent to-transparent" />
                        <figcaption className="absolute bottom-4 left-4 border-l-2 border-[#2F8DFF] pl-3 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-white">{photo.label}</figcaption>
                      </figure>
                    </Reveal>
                  ))}
                </div>
              </div>
            </section>

            <section id="capabilities" data-home-panel hidden={activeTab !== "capabilities"} aria-label="Capabilities">
              <Reveal>
                <SectionIntro number="02" label="CAPABILITIES" title="One contractor across the install package." lede="Mechanical, structural and process scopes coordinated through one site team." ratio="5/7" />
              </Reveal>
              <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {capabilityCards.map(([num, title, text], index) => (
                  <Reveal key={num} delay={index * 60}>
                    <a href={capabilityPaths[index]} className="panel-glow group flex h-full flex-col border border-white/[0.08] p-6 transition hover:border-[#2F8DFF]/50">
                      <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#86C0F4]">{num}</span>
                      <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.02em] text-white">{title}</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-400">{text}</p>
                      <span className="mt-auto pt-6 font-mono text-[11px] uppercase tracking-[0.16em] text-[#86C0F4] transition group-hover:translate-x-1">Explore →</span>
                    </a>
                  </Reveal>
                ))}
              </div>
              <div className="mt-16">
                <div className="flex items-end justify-between gap-4">
                  <SectionLabel light>Services index</SectionLabel>
                  <a href="/services" className="inline-flex min-h-11 items-center font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#86C0F4] transition hover:text-white">All {seoPages.length} services →</a>
                </div>
                <div className="mt-8">
                  <ServicesIndex />
                </div>
              </div>
            </section>

            <section id="industries" data-home-panel hidden={activeTab !== "industries"} aria-label="Industries">
              <Reveal>
                <SectionIntro number="03" label="INDUSTRIES" title="Industrial sectors we work across." lede="From waste and water plants to manufacturing, civil infrastructure and remote sites." ratio="7/5" />
              </Reveal>
              <div className="mt-16 border-y border-white/[0.08] py-20 sm:py-24">
                <p className="font-display text-[clamp(2.5rem,7vw,6.5rem)] font-semibold leading-[0.9] tracking-[-0.04em] text-white">
                  <span className="block">Built for</span>
                  <span className="block chrome-text">heavy industry.</span>
                  <span className="block">Ready for site.</span>
                </p>
              </div>
              <div className="mt-12 grid border-t border-white/[0.08] sm:grid-cols-2 lg:grid-cols-3">
                {industries.map((item, index) => (
                  <Reveal key={item} delay={index * 50} className={index === 0 || index === 4 ? "lg:col-span-2" : ""}>
                    <div className="flex min-h-24 items-center border-b border-white/[0.08] py-5 sm:border-r sm:px-6">
                      <span className="mr-4 font-mono text-[11px] font-medium tracking-[0.16em] text-slate-500">{String(index + 1).padStart(2, "0")}</span>
                      <span className="font-display text-lg font-semibold tracking-[-0.02em] text-white">{item}</span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </section>

            <section id="why" data-home-panel hidden={activeTab !== "why"} aria-label="Why">
              <Reveal>
                <SectionIntro number="04" label="WHY JJDS" title="Easy to deal with. Ready for site." lede="Defined scope, practical supervision, clear communication and clean handover." ratio="5/7" />
              </Reveal>
              <div className="mt-12 grid gap-4 sm:grid-cols-2">
                {tierProof.map((item, index) => (
                  <Reveal key={item.title} delay={index * 70}>
                    <article className="panel-glow h-full border border-white/[0.08] p-6">
                      <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#86C0F4]">{String(index + 1).padStart(2, "0")}</span>
                      <h3 className="mt-4 font-display text-xl font-semibold tracking-[-0.02em] text-white">{item.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-400">{item.text}</p>
                    </article>
                  </Reveal>
                ))}
              </div>

              <div className="mt-12 grid border-t border-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
                {trustStats.map(([title, text]) => (
                  <div key={title} className="border-b border-white/[0.08] py-5 sm:border-r sm:px-5">
                    <p className="font-display text-lg font-semibold tracking-[-0.02em] text-white">{title}</p>
                    <p className="mt-1 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-slate-500">{text}</p>
                  </div>
                ))}
              </div>

              <div className="mt-16 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
                <div>
                  <SectionLabel light>Project controls</SectionLabel>
                  <h3 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-4xl">Safety and quality kept with the job.</h3>
                </div>
                <div className="border-t border-white/[0.08]">
                  {complianceItems.map((item, index) => (
                    <Reveal key={item} delay={index * 50}>
                      <div className="grid grid-cols-[44px_1fr] gap-4 border-b border-white/[0.08] py-4">
                        <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-slate-500">{String(index + 1).padStart(2, "0")}</span>
                        <span className="text-sm font-semibold text-slate-200">{item}</span>
                      </div>
                    </Reveal>
                  ))}
                </div>
              </div>

              <div className="mt-16">
                <SectionLabel light>Delivery approach</SectionLabel>
                <h3 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-4xl">Plan it. Build it. Close it out.</h3>
                <ProcessSteps steps={deliverySteps} />
              </div>
            </section>

            <section id="contact" data-home-panel hidden={activeTab !== "contact"} aria-label="Contact">
              <Reveal>
                <SectionIntro number="05" label="CONTACT" title="Send the scope." lede="Drawings, photos, specifications or an RFQ are enough to get started." ratio="7/5" />
              </Reveal>
              <div className="mt-12 grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                <div>
                  <div className="border-t border-white/[0.08]">
                    <a href={`tel:${phoneClean}`} className="flex min-h-14 items-center justify-between border-b border-white/[0.08] py-4 font-display text-lg font-semibold text-white transition hover:text-[#99C8FF]"><span>PH {BRAND.phone}</span><span className="font-mono text-sm text-[#86C0F4]">→</span></a>
                    <a href={`mailto:${BRAND.email}`} className="flex min-h-14 items-center justify-between gap-4 border-b border-white/[0.08] py-4 font-display text-lg font-semibold text-white transition hover:text-[#99C8FF]"><span className="break-all">EM {BRAND.email}</span><span className="font-mono text-sm text-[#86C0F4]">→</span></a>
                  </div>
                  <p className="mt-6 max-w-sm text-sm leading-6 text-slate-400">JJDS Industries Pty Ltd • ABN {BRAND.abn} • ACN {BRAND.acn}</p>
                </div>
                <div className="panel-glow border border-white/[0.08] p-6 sm:p-8">
                  <EnquiryForm pageTitle="Website enquiry" />
                </div>
              </div>
            </section>
          </div>
        </section>
      </main>
      <Footer />
      <MobileButtons />
      <BackToTop />
    </>
  );
}

function ServiceGallery({ page }) {
  if (!page.gallery?.length) return null;
  return (
    <section className="mt-16">
      <SectionLabel light>Project photography</SectionLabel>
      <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-4xl">{page.galleryTitle || `${page.title} Gallery`}</h2>
      <p className="measure mt-4 text-base leading-7 text-slate-400">{page.galleryIntro || "Real JJDS project photography showing installation, fabrication and site delivery capability."}</p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {page.gallery.map((photo, index) => (
          <figure key={`${photo.src}-${index}`} className="group relative aspect-[4/3] overflow-hidden border border-white/[0.08] bg-[#0B1118]">
            <img src={photo.src} alt={photo.alt} loading="lazy" width={1200} height={900} className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#050A12]/80 via-transparent to-transparent" />
            <figcaption className="absolute bottom-4 left-4 border-l-2 border-[#2F8DFF] pl-3 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-white">{photo.label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function ServicePage({ page }) {
  const pageIndex = seoPages.findIndex((item) => item.path === page.path);
  const image = serviceImage(pageIndex < 0 ? 0 : pageIndex);
  const related = seoPages.filter((item) => item.path !== page.path).slice(0, 4);
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="bg-[#050A12] text-white">
        <section className="relative isolate overflow-hidden border-b border-white/[0.08]">
          <img src={image} alt={`${page.title} project photography`} className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,10,18,0.97)_0%,rgba(5,10,18,0.86)_45%,rgba(5,10,18,0.45)_100%)]" />
          <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(5,10,18,0.96)_0%,rgba(5,10,18,0.20)_55%,rgba(5,10,18,0.10)_100%)]" />
          <div className="absolute inset-0 blueprint-grid opacity-40" />
          <div className="relative mx-auto max-w-[1500px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-[140px]">
            <SectionLabel light>{page.eyebrow}</SectionLabel>
            <h1 className="mt-6 max-w-5xl font-display text-[clamp(2.8rem,8vw,6.8rem)] font-semibold leading-[0.9] tracking-[-0.04em] text-white">
              <span className="chrome-text">{page.title}</span>
            </h1>
            <p className="measure mt-6 text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">{page.hero}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <GradientButton href="#service-enquiry">Send RFQ / drawings</GradientButton>
              <GhostButton href={`tel:${phoneClean}`}>Call now</GhostButton>
            </div>
          </div>
        </section>

        <div className="mx-auto grid max-w-[1500px] gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:px-12 lg:py-[120px]">
          <div className="min-w-0">
            <section>
              <Reveal>
                <SectionIntro number="01" label="SCOPE" title="Site capability that matches the work." lede={page.description} ratio="7/5" />
              </Reveal>
              <dl className="mt-10 border-t border-white/[0.08]">
                {[
                  ["Service", page.title],
                  ["Scope", page.hero],
                  ["Sectors", page.sectors.join(" · ")],
                  ["Delivery", "Australia-wide mobilisation"],
                ].map(([label, value]) => (
                  <div key={label} className="spec-row grid gap-2 border-b border-white/[0.08] py-5 sm:grid-cols-[180px_1fr]">
                    <dt className="spec-label">{label}</dt>
                    <dd className="max-w-[60ch] text-sm leading-6 text-slate-200 sm:text-base">{value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="mt-16">
              <Reveal>
                <SectionIntro number="02" label="DELIVERABLES" title="What we deliver." ratio="5/7" />
              </Reveal>
              <ol className="mt-10 border-t border-white/[0.08]">
                {page.bullets.map((item, bulletIndex) => (
                  <Reveal key={item} delay={bulletIndex * 60}>
                    <li className="grid grid-cols-[56px_1fr] gap-4 border-b border-white/[0.08] py-5">
                      <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#86C0F4]">{String(bulletIndex + 1).padStart(2, "0")}</span>
                      <span className="font-display text-lg font-semibold tracking-[-0.02em] text-white">{item}</span>
                    </li>
                  </Reveal>
                ))}
              </ol>
            </section>

            <ServiceGallery page={page} />

            <section className="mt-16">
              <SectionLabel light>Best fit sectors</SectionLabel>
              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/[0.08] pt-6">
                {page.sectors.map((item) => (
                  <span key={item} className="border border-white/[0.12] px-4 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-slate-200">{item}</span>
                ))}
              </div>
            </section>

            <section className="mt-16">
              <SectionLabel light>Delivery approach</SectionLabel>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-4xl">Plan it. Build it. Close it out.</h2>
              <ProcessSteps steps={deliverySteps} />
            </section>

            <section className="mt-16">
              <SectionLabel light>Project controls</SectionLabel>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-4xl">Safety and quality kept with the job.</h2>
              <div className="mt-8 border-t border-white/[0.08]">
                {complianceItems.map((item, itemIndex) => (
                  <div key={item} className="grid grid-cols-[44px_1fr] gap-4 border-b border-white/[0.08] py-4">
                    <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-slate-500">{String(itemIndex + 1).padStart(2, "0")}</span>
                    <span className="text-sm font-semibold text-slate-200">{item}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="mt-16">
              <SectionLabel light>Related services</SectionLabel>
              <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-4xl">Other scopes we deliver.</h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {related.map((item) => (
                  <a key={item.path} href={item.path} className="panel-glow group flex items-center gap-4 border border-white/[0.08] p-4 transition hover:border-[#2F8DFF]/50">
                    <img src={serviceImage(Math.max(0, seoPages.findIndex((entry) => entry.path === item.path)))} alt={`${item.title} project photography`} loading="lazy" width={160} height={120} className="h-20 w-24 shrink-0 object-cover" />
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#86C0F4]">{item.eyebrow}</span>
                      <span className="mt-1 block font-display text-lg font-semibold leading-tight tracking-[-0.02em] text-white">{item.title}</span>
                    </span>
                  </a>
                ))}
              </div>
            </section>
          </div>

          <aside id="service-enquiry" className="lg:sticky lg:top-28 lg:self-start">
            <div className="panel-glow border border-white/[0.08] p-6 sm:p-8">
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#86C0F4]">Next step</p>
              <p className="mt-3 text-sm leading-6 text-slate-300">Send drawings, photos or an RFQ. We will confirm scope, access and mobilisation.</p>
              <div className="chrome-rule my-6" />
              <EnquiryForm pageTitle={page.title} />
            </div>
          </aside>
        </div>
      </main>
      <Footer />
      <MobileButtons />
      <BackToTop />
    </>
  );
}

function ServicesIndexPage() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="bg-[#050A12] text-white">
        <section className="relative isolate overflow-hidden border-b border-white/[0.08]">
          <div className="absolute inset-0 blueprint-grid opacity-40" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(0,91,255,0.22),transparent_38%)]" />
          <div className="relative mx-auto max-w-[1500px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-[140px]">
            <SectionLabel light>SERVICES INDEX</SectionLabel>
            <h1 className="mt-6 max-w-5xl font-display text-[clamp(3rem,9vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.04em] text-white">
              <span className="chrome-text">{seoPages.length} specialist service lines.</span>
            </h1>
            <p className="measure mt-6 text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">Mechanical installation, structural steel, process pipework, shutdowns and industrial plant delivery.</p>
          </div>
        </section>
        <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-[120px]">
          <div className="mx-auto max-w-[1500px]">
            <ServicesIndex />
          </div>
        </section>
        <section className="border-y border-white/[0.08] bg-[#08111E] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-[120px]">
          <div className="mx-auto grid max-w-[1500px] gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div>
              <SectionLabel light>Need a crew?</SectionLabel>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-5xl">Need a contractor for your next job?</h2>
              <p className="measure mt-5 text-base leading-7 text-slate-400">Mechanical installation, structural steel, process pipework, shutdowns and maintenance.</p>
            </div>
            <div className="flex flex-wrap gap-4 lg:justify-end">
              <GradientButton href="/#contact">Send an RFQ</GradientButton>
              <GhostButton href={`tel:${phoneClean}`}>Call JJDS</GhostButton>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileButtons />
      <BackToTop />
    </>
  );
}

function ProjectsPage() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="bg-[#050A12] text-white">
        <section className="relative isolate overflow-hidden border-b border-white/[0.08]">
          <div className="absolute inset-0 blueprint-grid opacity-40" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(0,91,255,0.22),transparent_38%)]" />
          <div className="relative mx-auto max-w-[1500px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-[140px]">
            <SectionLabel light>PROJECTS</SectionLabel>
            <h1 className="mt-6 max-w-5xl font-display text-[clamp(3rem,9vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.04em] text-white">
              <span className="chrome-text">Live project work.</span>
            </h1>
            <p className="measure mt-6 text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">Current JJDS Industries project photography and a clear look at the work we carry out.</p>
          </div>
        </section>
        <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-[120px]">
          <div className="mx-auto max-w-[1500px]">
            <LiveJobGallery jobs={liveJobs} />
          </div>
        </section>
        <section className="border-y border-white/[0.08] bg-[#08111E] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-[120px]">
          <div className="mx-auto grid max-w-[1500px] gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div>
              <SectionLabel light>Need a crew?</SectionLabel>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-5xl">Need a contractor for your next job?</h2>
              <p className="measure mt-5 text-base leading-7 text-slate-400">Mechanical installation, structural steel, process pipework, shutdowns and maintenance.</p>
            </div>
            <div className="flex flex-wrap gap-4 lg:justify-end">
              <GradientButton href="/#contact">Send an RFQ</GradientButton>
              <GhostButton href={`tel:${phoneClean}`}>Call JJDS</GhostButton>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <MobileButtons />
      <BackToTop />
    </>
  );
}

function NotFoundPage() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="relative grid min-h-[70vh] place-items-center overflow-hidden bg-[#050A12] px-5 py-24 text-white">
        <div className="absolute inset-0 blueprint-grid opacity-30" />
        <div className="relative mx-auto max-w-3xl text-center">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-[#86C0F4]">JJDS INDUSTRIES / 404</p>
          <p className="mt-6 font-display text-[clamp(6rem,20vw,14rem)] font-semibold leading-none tracking-[-0.06em] chrome-text">404</p>
          <h1 className="mt-4 font-display text-4xl font-semibold tracking-[-0.03em] sm:text-6xl">We couldn't find that page.</h1>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-400">Find our industrial installation services or get in touch about your project.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <GradientButton href="/services">View services</GradientButton>
            <GhostButton href="/projects">View projects</GhostButton>
            <GhostButton href="/#contact">Contact JJDS</GhostButton>
          </div>
        </div>
      </main>
      <Footer />
      <MobileButtons />
      <BackToTop />
    </>
  );
}

export default function App({ path = "/" }) {
  if (path === "/services") return <ServicesIndexPage />;
  if (path === "/projects") return <ProjectsPage />;
  if (path === "/404") return <NotFoundPage />;
  const page = seoPages.find((item) => item.path === path || item.aliases?.includes(path));
  if (page) return <ServicePage page={page} />;
  return <HomePage />;
}
