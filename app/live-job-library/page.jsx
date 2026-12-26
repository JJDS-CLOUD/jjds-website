import { liveJobs, liveJobFeedMeta } from "../../data/live-jobs";
import { Header, Footer, MobileButtons, BackToTop } from "../../src/SiteChrome";
import LiveJobGallery from "../../src/LiveJobGallery";

export const metadata = {
  title: liveJobFeedMeta.title,
  description: liveJobFeedMeta.description,
  alternates: { canonical: "/live-job-library" },
  openGraph: {
    title: liveJobFeedMeta.title,
    description: liveJobFeedMeta.description,
    url: "https://www.jjdsindustries.com.au/live-job-library",
    type: "website",
    images: ["/live-jobs/20261111_072319296_iOS.jpg"],
  },
};

export default function LiveJobLibraryPage() {
  return (
    <>
      <Header />
      <main id="main-content" tabIndex={-1} className="bg-[#050A12] text-white">
        <section className="relative isolate overflow-hidden border-b border-white/[0.08]">
          <div className="absolute inset-0 blueprint-grid opacity-40" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(0,91,255,0.22),transparent_38%)]" />
          <div className="relative mx-auto max-w-[1500px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-[140px]">
            <p className="eyebrow">LIVE JOB LIBRARY</p>
            <h1 className="mt-6 max-w-5xl font-display text-[clamp(3rem,9vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.04em] text-white">
              <span className="chrome-text">Live Job Library</span>
            </h1>
            <p className="measure mt-6 text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              Current JJDS Industries project photography and a clear look at the work we carry out.
            </p>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-[120px]">
          <div className="mx-auto max-w-[1500px]">
            <div className="mb-12 grid gap-4 lg:grid-cols-2">
              {liveJobs.map((job) => (
                <article key={job.id} className="panel-glow border border-white/[0.08] p-6">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#86C0F4]">{job.status} · {job.location}</p>
                  <h2 className="mt-3 font-display text-2xl font-semibold leading-tight tracking-[-0.02em] text-white">{job.title}</h2>
                  <p className="mt-3 text-sm leading-6 text-slate-400">{job.summary}</p>
                  <p className="mt-4 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-slate-500">Updated {job.updated}</p>
                </article>
              ))}
            </div>
            <LiveJobGallery jobs={liveJobs} />
          </div>
        </section>

        <section className="border-y border-white/[0.08] bg-[#08111E] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-[120px]">
          <div className="mx-auto grid max-w-[1500px] gap-8 lg:grid-cols-[1fr_0.8fr] lg:items-center">
            <div>
              <p className="eyebrow">Need a crew?</p>
              <h2 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-[-0.03em] text-white sm:text-5xl">Need a contractor for your next job?</h2>
              <p className="measure mt-5 text-base leading-7 text-slate-400">Mechanical installation, structural steel, process pipework, shutdowns and maintenance.</p>
            </div>
            <div className="flex flex-wrap gap-4 lg:justify-end">
              <a href="/#contact" className="jjds-primary inline-flex min-h-12 items-center justify-center px-6 font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-white transition">Send an RFQ</a>
              <a href="tel:0427626101" className="jjds-secondary inline-flex min-h-12 items-center justify-center px-6 font-mono text-[11px] font-medium uppercase tracking-[0.16em] transition">Call JJDS</a>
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
