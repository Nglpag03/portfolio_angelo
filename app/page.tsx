"use client";

import { useEffect, useState } from "react";
import { projects } from "../lib/projects";

const EMAIL = "angelopaguila36@gmail.com";
const GITHUB = "https://github.com/Nglpag03";

const links = [
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function Home() {
  const [showMobileNav, setShowMobileNav] = useState(false);
  const [active, setActive] = useState<string>("about");

useEffect(() => {
  const onScroll = () => {
    const scrolled = window.scrollY;
    setShowMobileNav(scrolled > 120);

    // If at the very bottom of the page, force "contact"
    const atBottom =
      window.innerHeight + scrolled >=
      document.documentElement.scrollHeight - 20;

    if (atBottom) {
      setActive("contact");
      return;
    }

    // Otherwise find the current section by position
    const offset = window.innerHeight * 0.35;
    let current = links[0].id;

    for (const l of links) {
      const el = document.getElementById(l.id);
      if (!el) continue;
      if (el.getBoundingClientRect().top <= offset) {
        current = l.id;
      }
    }

    setActive(current);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  return () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
  };
}, []);
  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => sections.forEach((s) => observer.unobserve(s));
  }, []);

  const handleMobileNavClick = (id: string) => {
    setActive(id);
    setShowMobileNav(true);
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-400 lg:flex lg:justify-center">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-12 lg:flex-row lg:gap-16 lg:px-12 lg:py-24">
        
        {/* LEFT COLUMN: Sticky Intro / Nav / Desktop Socials */}
        <header className="lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-1/2 lg:flex-col lg:justify-between lg:py-12">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-teal-300">
              Full-stack Developer
            </p>
            <h1 className="text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl">
              Angelo Paguila
            </h1>
            <h2 className="mt-3 text-lg font-medium text-slate-300">
              Web &amp; Mobile Apps · React · Next.js · Supabase
            </h2>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              CS graduate at Cagayan State University (2026) shipping real-world apps and web apps.
            </p>

            {/* Desktop Navigation */}
            <nav className="mt-12 hidden lg:block" aria-label="In-page">
              <ul className="space-y-4 text-xs font-medium uppercase tracking-widest">
                {links.map((l) => {
                  const isActive = active === l.id;
                  return (
                    <li key={l.id}>
                      <a
                        href={`#${l.id}`}
                        onClick={() => setActive(l.id)}
                        className={`group flex items-center gap-3 transition-colors ${
                          isActive ? "text-teal-300" : "text-slate-400 hover:text-slate-100"
                        }`}
                      >
                        <span
                          className={`h-px transition-all ${
                            isActive
                              ? "w-12 bg-teal-300"
                              : "w-8 bg-slate-600 group-hover:w-12 group-hover:bg-teal-300"
                          }`}
                        />
                        {l.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </div>

          {/* Desktop-only Footer / Socials pinned bottom-left */}
          <div className="hidden lg:flex items-center gap-5 text-sm">
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-teal-300 transition-colors">
              GitHub
            </a>
            <a href={`mailto:${EMAIL}`} className="text-slate-400 hover:text-teal-300 transition-colors">
              Email
            </a>
            <span className="text-slate-600">·</span>
            <span className="text-xs text-slate-500">Cagayan, PH</span>
          </div>
        </header>

        {/* Mobile Sticky Top Bar (only appears once scrolled or nav clicked) */}
        <header
          className={`sticky top-0 z-50 -mx-6 mb-8 flex items-center justify-between border-b border-slate-800 bg-[#0f172a]/90 px-6 py-4 backdrop-blur transition-all duration-300 lg:hidden ${
            showMobileNav
              ? "translate-y-0 opacity-100"
              : "-translate-y-full opacity-0 pointer-events-none"
          }`}
        >
          <nav className="flex items-center gap-5 text-xs font-medium uppercase tracking-widest text-slate-300">
            {links.map((l) => {
              const isActive = active === l.id;
              return (
                <a
                  key={l.id}
                  href={`#${l.id}`}
                  onClick={() => handleMobileNavClick(l.id)}
                  className={`relative py-1 transition-colors ${
                    isActive ? "text-teal-300" : "text-slate-400 hover:text-slate-100"
                  }`}
                >
                  {l.label}
                  <span
                    className={`absolute bottom-0 left-0 h-0.5 bg-teal-300 transition-all duration-300 ${
                      isActive ? "w-full" : "w-0"
                    }`}
                  />
                </a>
              );
            })}
          </nav>
        </header>

        {/* Floating Back-to-Top button */}
        <a
          href="#"
          className={`fixed bottom-6 right-3 z-50 rounded-full border border-teal-300/40 bg-[#0f172a] px-4 py-2 text-xs font-medium text-teal-300 shadow-lg hover:bg-teal-300/10 transition-all duration-300 lg:hidden ${
            showMobileNav ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
          }`}
        >
          ↑ Top
        </a>

        {/* RIGHT COLUMN: Scrollable Content */}
        <main className="flex-1 lg:w-1/2 lg:py-12">
          {/* About Section */}
          <section id="about" className="mb-24 scroll-mt-24">
            <div className="mb-6 flex items-center gap-4">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200">
                01. About
              </h2>
              <div className="h-px flex-1 bg-slate-700" />
            </div>
            <p className="text-base leading-relaxed text-slate-400">
              I&apos;m a Computer Science student at Cagayan State University (graduating 2026)
              and a full-stack developer focused on React, Next.js, and React Native. I&apos;ve
              shipped two real-world applications: an AI meeting-documentation platform currently
              used by my department, and a clinic management app built for a practicing dentist.
              I care about building things that actually get used — clean data models, reliable
              deployments, and interfaces that don&apos;t get in the way.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Currently looking for a junior full-stack or frontend role where I can contribute
              to real products and keep learning.
            </p>
          </section>

          {/* Projects Section */}
          <section id="projects" className="mb-24 scroll-mt-24">
            <div className="mb-6 flex items-center gap-4">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200">
                02. Projects
              </h2>
              <div className="h-px flex-1 bg-slate-700" />
            </div>

            <div className="space-y-16">
              {projects.map((p) => (
                <article
                  key={p.slug}
                  className="group relative rounded-lg p-4 -mx-4 transition-all hover:bg-slate-800/40 hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)]"
                >
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span className="h-5 w-1 rounded-full bg-slate-600 transition-colors group-hover:bg-teal-300" />
                      <h3 className="text-xl font-bold tracking-tight text-white transition-colors group-hover:text-teal-300 sm:text-2xl">
                        {p.name}
                      </h3>
                      {p.featured && (
                        <span className="rounded-full bg-teal-300/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-teal-300">
                          Featured
                        </span>
                      )}
                    </div>
                    <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                      {p.slug === "speaknotes"
                        ? "Thesis System · 2025"
                        : p.slug === "dentnotes"
                        ? "Client Project · 2025"
                        : "Coursework"}
                    </span>
                  </div>

                  <p className="mb-3 text-sm font-medium text-slate-300">{p.tagline}</p>

                  <dl className="space-y-2 text-sm text-slate-400">
                    <div>
                      <dt className="font-medium text-slate-300">Problem</dt>
                      <dd>{p.problem}</dd>
                    </div>
                    <div>
                      <dt className="font-medium text-slate-300">What I built</dt>
                      <dd>{p.built}</dd>
                    </div>
                    <div>
                      <dt className="font-medium text-slate-300">Outcome</dt>
                      <dd>{p.outcome}</dd>
                    </div>
                  </dl>

                  {/* Tech Stack */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.stack.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-teal-300/10 px-2.5 py-1 text-xs font-medium text-teal-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Links */}
                  <div className="mt-4 flex flex-wrap gap-4 text-xs font-medium">
                    {p.links.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-slate-300 hover:text-teal-300 transition-colors"
                      >
                        {l.label}
                        {l.note && <span className="text-slate-500">({l.note})</span>}
                        <span aria-hidden="true">↗</span>
                      </a>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="scroll-mt-24">
            <div className="mb-6 flex items-center gap-4">
              <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200">
                03. Contact
              </h2>
              <div className="h-px flex-1 bg-slate-700" />
            </div>
            <p className="mb-6 max-w-md text-base leading-relaxed text-slate-400">
              I&apos;m open to junior full-stack and frontend roles. The fastest way to reach me
              is email — I usually reply within a day.
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-block rounded border border-teal-300 px-6 py-3 text-sm font-medium text-teal-300 hover:bg-teal-300/10 transition-colors"
            >
              Say hello
            </a>
          </section>
        </main>

        {/* Mobile-only Footer at the very bottom */}
        <footer className="mt-16 flex items-center justify-between border-t border-slate-800 pt-3 pb-10 text-sm lg:hidden">
          <div className="flex items-center gap-5">
            <a
              href={GITHUB}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 hover:text-teal-300 transition-colors"
            >
              GitHub
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="text-slate-400 hover:text-teal-300 transition-colors"
            >
              Email
            </a>
          </div>
          <span className="text-xs text-slate-500">Cagayan, PH</span>
        </footer>
      </div>
    </div>
  );
}