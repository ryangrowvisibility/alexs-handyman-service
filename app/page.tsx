const services = [
  { n: "01", title: "Plumbing", desc: "Leak detection, pipe repairs, faucet and fixture installation. Alex traces every drip to its source." },
  { n: "02", title: "Electrical", desc: "Wiring troubleshooting, light fixture installation, photocell switches, outdoor lamp repairs." },
  { n: "03", title: "Gutter Cleaning", desc: "Professional gutter cleaning with thorough follow-through — done right, not just done." },
  { n: "04", title: "Fixture Installation", desc: "Hardware, lighting, and home fixtures installed level, secure, and precisely aligned." },
  { n: "05", title: "Furniture Assembly", desc: "Flat-pack furniture assembled correctly the first time, every fastener tightened." },
  { n: "06", title: "Painting", desc: "Interior and exterior painting. Clean lines, careful prep, and a finish that lasts." },
  { n: "07", title: "Demolition & Hauling", desc: "Demo work and junk hauling for home improvement projects — site left clean." },
  { n: "08", title: "Yard Work", desc: "General yard maintenance tasks to keep your property tidy and cared-for." },
];

const testimonials = [
  {
    quote: "Alex methodically traced a wiring short hidden in a corroded access door at the base of an old yard lamp — repaired the wiring, installed a photocell switch, and secured the fixture. A careful and thorough job.",
    context: "Electrical Repair · Ceres",
  },
  {
    quote: "Alex cleaned our gutters professionally. His attitude was great, his pricing was fair, and we would definitely hire him again.",
    context: "Gutter Cleaning · Modesto",
  },
  {
    quote: "Quick to respond, professional, polite, top quality work, and very reasonable prices. Rain or shine, Alex shows up. I would recommend him for any home project.",
    context: "Home Maintenance · Stanislaus County",
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            name: "Alex's Handyman Service",
            description:
              "5-star handyman serving Ceres and Modesto, CA. Meticulous, courteous, fairly priced. Rain or shine.",
            telephone: "(209) 672-1416",
            areaServed: ["Ceres, CA", "Modesto, CA", "Stanislaus County, CA"],
            openingHours: ["Mo-Fr 08:00-17:30", "Sa 08:00-14:30"],
            aggregateRating: {
              "@type": "AggregateRating",
              ratingValue: "5.0",
              reviewCount: "20",
            },
          }),
        }}
      />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[oklch(0.42_0.10_210)] focus:text-white focus:rounded"
      >
        Skip to main content
      </a>

      {/* Navbar */}
      <header className="sticky top-0 z-40 bg-[oklch(0.99_0.004_220)]/95 backdrop-blur-sm border-b border-[oklch(0.88_0.015_218)]">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <span className="text-lg font-bold text-[oklch(0.20_0.040_210)] tracking-tight" style={{ fontFamily: "'Cardo', Georgia, serif" }}>
            Alex&apos;s Handyman
          </span>
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {[["#services", "Services"], ["#about", "About"], ["#contact", "Contact"]].map(([href, label]) => (
              <a key={href} href={href} className="text-sm font-medium text-[oklch(0.50_0.025_212)] hover:text-[oklch(0.42_0.10_210)] transition-colors duration-200 cursor-pointer">
                {label}
              </a>
            ))}
            <a href="tel:+12096721416" className="px-4 py-2 bg-[oklch(0.42_0.10_210)] text-white text-sm font-bold rounded-full transition-all duration-150 hover:bg-[oklch(0.35_0.12_208)] active:scale-[0.97] cursor-pointer">
              (209) 672-1416
            </a>
          </nav>
          <a href="tel:+12096721416" className="md:hidden px-4 py-2 bg-[oklch(0.42_0.10_210)] text-white text-sm font-bold rounded-full active:scale-[0.97] transition-transform duration-150 cursor-pointer">
            Call Now
          </a>
        </div>
      </header>

      <main id="main-content">
        {/* Hero */}
        <section className="relative overflow-hidden min-h-[100dvh] flex items-center bg-[oklch(0.99_0.004_220)]">
          {/* Decorative "20" */}
          <span
            className="absolute right-[-1rem] bottom-[-3rem] font-bold text-[22rem] leading-none text-[oklch(0.93_0.025_215)] select-none pointer-events-none hidden lg:block"
            aria-hidden="true"
            style={{ fontFamily: "'Cardo', Georgia, serif" }}
          >
            20
          </span>

          {/* Decorative accent bar */}
          <div className="absolute top-0 left-0 w-2 h-full bg-[oklch(0.42_0.10_210)] hidden lg:block" aria-hidden="true" />

          <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-12 py-24 w-full">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[oklch(0.92_0.04_215)] text-[oklch(0.42_0.10_210)] text-xs font-bold uppercase tracking-widest mb-8">
                <svg width="10" height="10" viewBox="0 0 12 12" fill="oklch(0.42 0.10 210)" aria-hidden="true">
                  <path d="M6 1l1.35 2.73L10.5 4.27l-2.25 2.19.53 3.09L6 8.1l-2.78 1.45.53-3.09L1.5 4.27l3.15-.54L6 1z"/>
                </svg>
                5.0 · 20 Five-Star Reviews · Zero Complaints
              </div>

              <h1 className="text-5xl md:text-7xl text-[oklch(0.20_0.040_210)] leading-[1.0] mb-6" style={{ fontFamily: "'Cardo', Georgia, serif" }}>
                Attention to Detail.<br />
                <em className="text-[oklch(0.42_0.10_210)]">Rain or Shine.</em>
              </h1>

              <p className="text-xl text-[oklch(0.50_0.025_212)] leading-relaxed mb-8 max-w-xl">
                Alex personally handles every job in Ceres and Modesto. Meticulous work, fair pricing,
                and a professional attitude that earns repeat customers — whatever the weather.
              </p>

              <div className="flex flex-wrap gap-3 mb-10">
                {["Ceres, CA", "Modesto, CA", "Stanislaus County", "Mon–Sat", "Free Estimates"].map((tag) => (
                  <span key={tag} className="px-3 py-1 rounded-full border border-[oklch(0.88_0.015_218)] text-sm text-[oklch(0.50_0.025_212)]">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="tel:+12096721416"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-[oklch(0.42_0.10_210)] text-white font-bold text-base rounded-full transition-all duration-150 hover:bg-[oklch(0.35_0.12_208)] active:scale-[0.97] cursor-pointer"
                  aria-label="Call Alex at (209) 672-1416"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.27 1.2 2 2 0 012.27 0H5.3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.38 7.9a16 16 0 006.72 6.72l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7a2 2 0 011.72 2.02z"/>
                  </svg>
                  (209) 672-1416
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-[oklch(0.88_0.015_218)] text-[oklch(0.42_0.10_210)] font-semibold text-base rounded-full transition-all duration-150 hover:border-[oklch(0.42_0.10_210)] cursor-pointer"
                >
                  View Services
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Stats strip */}
        <section className="bg-[oklch(0.20_0.040_210)] py-10" aria-label="Trust signals">
          <div className="max-w-6xl mx-auto px-6">
            <dl className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { v: "5.0★", l: "Google Rating" },
                { v: "20", l: "Perfect Reviews" },
                { v: "4×", l: "Praised for Detail" },
                { v: "Rain or Shine", l: "Always Shows Up" },
              ].map((s) => (
                <div key={s.l} className="text-center">
                  <dt className="text-3xl font-bold text-[oklch(0.92_0.04_215)] mb-1" style={{ fontFamily: "'Cardo', Georgia, serif" }}>
                    {s.v}
                  </dt>
                  <dd className="text-xs text-[oklch(0.65_0.020_215)] font-semibold uppercase tracking-wider">
                    {s.l}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-24 bg-[oklch(0.99_0.004_220)]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-16">
              <span className="text-xs font-bold uppercase tracking-widest text-[oklch(0.42_0.10_210)] mb-3 block">
                Services
              </span>
              <h2 className="text-4xl md:text-5xl text-[oklch(0.20_0.040_210)] mb-4" style={{ fontFamily: "'Cardo', Georgia, serif" }}>
                Every Job, Done Right
              </h2>
              <p className="text-lg text-[oklch(0.50_0.025_212)] max-w-xl">
                Alex doesn&apos;t rush. He reads the problem, plans the fix, and executes cleanly — then leaves the site the way he found it.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {services.map((svc) => (
                <div
                  key={svc.n}
                  className="group flex gap-5 p-6 rounded-2xl hover:bg-[oklch(0.92_0.04_215)] transition-colors duration-200"
                >
                  <span className="flex-shrink-0 text-3xl font-bold text-[oklch(0.88_0.020_215)] group-hover:text-[oklch(0.42_0.10_210)] transition-colors duration-200 leading-none pt-0.5" style={{ fontFamily: "'Cardo', Georgia, serif" }}>
                    {svc.n}
                  </span>
                  <div>
                    <h3 className="font-bold text-[oklch(0.20_0.040_210)] mb-1">{svc.title}</h3>
                    <p className="text-sm text-[oklch(0.50_0.025_212)] leading-relaxed">{svc.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-24 bg-[oklch(0.20_0.040_210)]">
          <div className="max-w-6xl mx-auto px-6">
            <div className="mb-14">
              <span className="text-xs font-bold uppercase tracking-widest text-[oklch(0.92_0.04_215)] mb-3 block">
                What Customers Say
              </span>
              <h2 className="text-4xl md:text-5xl text-white" style={{ fontFamily: "'Cardo', Georgia, serif" }}>
                20 Reviews. All Perfect.
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {testimonials.map((t, i) => (
                <figure key={i} className="flex flex-col p-8 rounded-2xl bg-[oklch(0.27_0.045_210)]">
                  <svg width="28" height="22" viewBox="0 0 32 24" fill="oklch(0.92 0.04 215)" className="mb-5" aria-hidden="true">
                    <path d="M0 24V14.4C0 6.4 4 1.8 12 0l1.8 2.4C8.8 3.8 6 6.6 5.4 11H10V24H0zm18 0V14.4C18 6.4 22 1.8 30 0l1.8 2.4C26.8 3.8 24 6.6 23.4 11H28V24H18z"/>
                  </svg>
                  <blockquote className="text-base text-[oklch(0.82_0.015_220)] leading-relaxed flex-1 italic" style={{ fontFamily: "'Cardo', Georgia, serif" }}>
                    &ldquo;{t.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-6 text-xs text-[oklch(0.65_0.020_215)] font-bold uppercase tracking-wide">
                    {t.context}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-24 bg-[oklch(0.99_0.004_220)]">
          <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[oklch(0.42_0.10_210)] mb-3 block">About Alex</span>
              <h2 className="text-4xl md:text-5xl text-[oklch(0.20_0.040_210)] mb-6" style={{ fontFamily: "'Cardo', Georgia, serif" }}>
                The Handyman Who<br />Notices Everything
              </h2>
              <div className="space-y-5 text-[oklch(0.50_0.025_212)] leading-relaxed">
                <p>
                  Alex built his reputation on a simple principle: do it right, or don&apos;t do it.
                  When he shows up to trace an electrical problem, he doesn&apos;t stop at the obvious — he follows
                  the wire until he finds the real source. Four different customers mentioned &ldquo;attention to detail&rdquo;
                  without being asked.
                </p>
                <p>
                  Three mentioned his cleanliness. Three mentioned his courtesy. Those aren&apos;t accidents —
                  that&apos;s a professional standard Alex holds himself to on every job.
                </p>
                <p>
                  He personally responds to every review. When he says he&apos;ll be there, he means it —
                  rain or shine. That&apos;s how you earn 20 perfect five-star reviews.
                </p>
              </div>
            </div>

            {/* Hours & details */}
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-[oklch(0.92_0.04_215)]">
                <h3 className="font-bold text-[oklch(0.20_0.040_210)] mb-4">Hours</h3>
                <dl className="space-y-2">
                  {[
                    ["Mon – Fri", "8:00am – 5:30pm"],
                    ["Saturday", "8:00am – 2:30pm"],
                    ["Sunday", "Closed"],
                  ].map(([day, hours]) => (
                    <div key={day} className="flex justify-between text-sm">
                      <dt className="text-[oklch(0.50_0.025_212)]">{day}</dt>
                      <dd className="font-semibold text-[oklch(0.20_0.040_210)]">{hours}</dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="p-6 rounded-2xl bg-[oklch(0.92_0.04_215)]">
                <h3 className="font-bold text-[oklch(0.20_0.040_210)] mb-3">Service Area</h3>
                <p className="text-sm text-[oklch(0.50_0.025_212)]">
                  Ceres, CA · Modesto, CA · Stanislaus County and surrounding areas
                </p>
              </div>

              <div className="p-6 rounded-2xl bg-[oklch(0.92_0.04_215)]">
                <h3 className="font-bold text-[oklch(0.20_0.040_210)] mb-3">What Alex Brings</h3>
                <ul className="space-y-2 text-sm text-[oklch(0.50_0.025_212)]">
                  {[
                    "Years of building maintenance experience",
                    "Responds personally to every customer review",
                    "Quick response times — doesn't leave you waiting",
                    "Professional attitude from start to finish",
                    "Very reasonable, transparent pricing",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="oklch(0.42 0.10 210)" strokeWidth="2.5" className="flex-shrink-0 mt-0.5" aria-hidden="true">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section id="contact" className="py-24 bg-[oklch(0.42_0.10_210)]">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl text-white mb-4" style={{ fontFamily: "'Cardo', Georgia, serif" }}>
              Ready When You Are
            </h2>
            <p className="text-lg text-[oklch(0.88_0.035_215)] mb-10 max-w-xl mx-auto">
              Call Alex for a free estimate. He&apos;ll give you an honest price, show up on time, and leave the job cleaner than he found it.
            </p>

            <a
              href="tel:+12096721416"
              className="inline-flex items-center gap-3 px-10 py-5 bg-white text-[oklch(0.42_0.10_210)] font-bold text-lg rounded-full shadow-lg transition-all duration-150 hover:shadow-xl active:scale-[0.97] cursor-pointer"
              aria-label="Call Alex at (209) 672-1416"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 9.81 19.79 19.79 0 01.27 1.2 2 2 0 012.27 0H5.3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.38 7.9a16 16 0 006.72 6.72l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7a2 2 0 011.72 2.02z"/>
              </svg>
              (209) 672-1416
            </a>

            <div className="mt-8 flex flex-wrap gap-6 justify-center text-sm text-[oklch(0.88_0.035_215)]">
              <div className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
                Mon–Fri 8am–5:30pm · Sat 8am–2:30pm
              </div>
              <div className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                Ceres &amp; Modesto, CA
              </div>
              <div className="flex items-center gap-2">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
                Rain or Shine
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[oklch(0.20_0.040_210)] py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <p className="font-bold text-lg text-white mb-1" style={{ fontFamily: "'Cardo', Georgia, serif" }}>
              Alex&apos;s Handyman Service
            </p>
            <p className="text-sm text-[oklch(0.55_0.020_215)]">Ceres &amp; Modesto, CA · (209) 672-1416</p>
          </div>
          <p className="text-xs text-[oklch(0.45_0.018_215)]">
            © {new Date().getFullYear()} Alex&apos;s Handyman Service. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
