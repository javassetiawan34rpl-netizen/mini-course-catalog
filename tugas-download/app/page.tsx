"use client";

import React, { useEffect, useRef, useState } from "react";

// ---------------------------------------------------------------------------
// Content — ganti semua data di bawah ini dengan info kamu sendiri.
// ---------------------------------------------------------------------------

const projects = [
  {
    id: "01",
    title: "Nirmala",
    subtitle: "Aplikasi Perbankan Digital",
    year: "2024",
    tags: ["Mobile App", "Fintech"],
    pattern: 1,
  },
  {
    id: "02",
    title: "Rangkai",
    subtitle: "Design System untuk Startup SaaS",
    year: "2023",
    tags: ["Design System", "B2B SaaS"],
    pattern: 2,
  },
  {
    id: "03",
    title: "Kertas",
    subtitle: "Rebranding Studio Kreatif",
    year: "2023",
    tags: ["Brand Identity"],
    pattern: 3,
  },
  {
    id: "04",
    title: "Ambang",
    subtitle: "Eksplorasi Onboarding E-commerce",
    year: "2022",
    tags: ["Case Study", "E-commerce"],
    pattern: 4,
  },
];

const skills = [
  "UI Design",
  "UX Research",
  "Design System",
  "Prototyping",
  "Brand Identity",
  "Motion Design",
];

const tools = ["Figma", "Illustrator", "Framer", "After Effects", "Notion"];

const process = [
  {
    n: "01",
    title: "Pahami",
    desc: "Riset pengguna, wawancara stakeholder, dan pemetaan masalah — sebelum satu piksel pun digambar.",
  },
  {
    n: "02",
    title: "Susun",
    desc: "Wireframe, grid, dan sistem komponen dibangun berlapis, dari struktur besar ke detail kecil.",
  },
  {
    n: "03",
    title: "Uji",
    desc: "Prototipe diuji ke pengguna asli, direvisi, diuji lagi. Desain selesai saat data bilang selesai.",
  },
];

// ---------------------------------------------------------------------------

export default function Portfolio() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [guide, setGuide] = useState<{ x: number; y: number } | null>(null);
  const [canTrack, setCanTrack] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setCanTrack(mq.matches);
    const handler = (e: MediaQueryListEvent) => setCanTrack(e.matches);
    mq.addEventListener?.("change", handler);
    return () => mq.removeEventListener?.("change", handler);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!canTrack || !heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    setGuide({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseLeave = () => setGuide(null);

  return (
    <div className="pf-root">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap');

        .pf-root {
          --paper: #FAFAF6;
          --ink: #16151A;
          --graphite: #6B6862;
          --line: #E5E2D9;
          --signal: #2F5AFF;
          --signal-soft: #EDF0FF;
          --chip: #F1EEE4;

          background: var(--paper);
          color: var(--ink);
          font-family: 'IBM Plex Sans', sans-serif;
          line-height: 1.55;
          -webkit-font-smoothing: antialiased;
          width: 100%;
        }

        .pf-root * { box-sizing: border-box; }
        .pf-root h1, .pf-root h2, .pf-root h3 { margin: 0; font-family: 'Space Grotesk', sans-serif; }
        .pf-root p { margin: 0; }
        .pf-root a { color: inherit; text-decoration: none; }
        .pf-root :focus-visible { outline: 2px solid var(--signal); outline-offset: 3px; }

        .pf-mono {
          font-family: 'IBM Plex Mono', monospace;
          letter-spacing: 0.04em;
        }

        .pf-wrap {
          max-width: 1080px;
          margin: 0 auto;
          padding-left: clamp(20px, 5vw, 56px);
          padding-right: clamp(20px, 5vw, 56px);
        }

        /* ---------- Nav ---------- */
        .pf-nav {
          position: sticky;
          top: 0;
          z-index: 20;
          background: rgba(250, 250, 246, 0.86);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid var(--line);
        }
        .pf-nav-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 18px;
          padding-bottom: 18px;
        }
        .pf-logo {
          font-weight: 600;
          font-size: 15px;
        }
        .pf-nav-links {
          display: flex;
          align-items: center;
          gap: clamp(16px, 3vw, 32px);
          font-size: 13px;
          color: var(--graphite);
        }
        .pf-nav-links a { transition: color 0.15s ease; }
        .pf-nav-links a:hover { color: var(--ink); }
        .pf-nav-cta {
          border: 1px solid var(--ink);
          border-radius: 999px;
          padding: 7px 16px;
          font-size: 13px;
          color: var(--ink) !important;
        }
        .pf-nav-cta:hover { background: var(--ink); color: var(--paper) !important; }

        /* ---------- Hero ---------- */
        .pf-hero {
          position: relative;
          overflow: hidden;
          padding-top: clamp(56px, 12vw, 120px);
          padding-bottom: clamp(64px, 10vw, 112px);
          border-bottom: 1px solid var(--line);
        }
        .pf-eyebrow {
          display: inline-block;
          font-size: 12px;
          color: var(--signal);
          margin-bottom: 20px;
        }
        .pf-hero h1 {
          font-size: clamp(44px, 8vw, 92px);
          font-weight: 700;
          letter-spacing: -0.02em;
          line-height: 1.02;
        }
        .pf-role {
          margin-top: 14px;
          font-size: clamp(16px, 2.4vw, 20px);
          color: var(--graphite);
          font-weight: 500;
        }
        .pf-tagline {
          margin-top: 22px;
          max-width: 46ch;
          font-size: 16px;
          color: var(--graphite);
        }
        .pf-hero-actions {
          margin-top: 36px;
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }
        .pf-btn {
          font-size: 14px;
          font-weight: 500;
          padding: 12px 22px;
          border-radius: 999px;
          border: 1px solid var(--ink);
          transition: transform 0.15s ease, background 0.15s ease, color 0.15s ease;
        }
        .pf-btn-solid { background: var(--ink); color: var(--paper); }
        .pf-btn-solid:hover { transform: translateY(-1px); background: var(--signal); border-color: var(--signal); }
        .pf-btn-ghost { color: var(--ink); }
        .pf-btn-ghost:hover { transform: translateY(-1px); background: var(--chip); }

        .pf-hero-hint {
          position: absolute;
          right: clamp(20px, 5vw, 56px);
          bottom: 22px;
          font-size: 11px;
          color: var(--graphite);
          opacity: 0.8;
        }

        /* cursor ruler / signature element */
        .pf-guide-line {
          position: absolute;
          pointer-events: none;
          background: var(--signal);
          opacity: 0.35;
        }
        .pf-guide-h { left: 0; right: 0; height: 1px; }
        .pf-guide-v { top: 0; bottom: 0; width: 1px; }
        .pf-guide-badge {
          position: absolute;
          pointer-events: none;
          transform: translate(12px, -50%);
          font-size: 11px;
          background: var(--ink);
          color: var(--paper);
          padding: 3px 8px;
          border-radius: 4px;
          white-space: nowrap;
        }

        /* ---------- Section shells ---------- */
        .pf-section {
          padding-top: clamp(56px, 9vw, 96px);
          padding-bottom: clamp(56px, 9vw, 96px);
          border-bottom: 1px solid var(--line);
        }
        .pf-section:last-of-type { border-bottom: none; }
        .pf-section-head {
          margin-bottom: clamp(32px, 5vw, 56px);
        }
        .pf-section-head .pf-eyebrow { color: var(--graphite); }
        .pf-section-head h2 {
          font-size: clamp(28px, 4vw, 40px);
          font-weight: 600;
          letter-spacing: -0.01em;
        }
        .pf-section-intro {
          margin-top: 12px;
          max-width: 52ch;
          color: var(--graphite);
          font-size: 15px;
        }

        /* ---------- Work grid ---------- */
        .pf-work-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: clamp(20px, 3vw, 32px);
        }
        .pf-card {
          border: 1px solid var(--line);
          border-radius: 14px;
          padding: 16px;
          transition: border-color 0.2s ease, transform 0.2s ease;
        }
        .pf-card:hover { border-color: var(--signal); transform: translateY(-2px); }
        .pf-card-art {
          aspect-ratio: 16 / 10;
          border-radius: 8px;
          margin-bottom: 18px;
          transition: transform 0.4s ease;
        }
        .pf-card:hover .pf-card-art { transform: scale(1.015); }
        .pf-card[data-pattern="1"] .pf-card-art {
          background:
            repeating-linear-gradient(135deg, rgba(47,90,255,0.16) 0 2px, transparent 2px 16px),
            linear-gradient(160deg, #EDF0FF, #FAFAF6 70%);
        }
        .pf-card[data-pattern="2"] .pf-card-art {
          background:
            repeating-linear-gradient(0deg, rgba(22,21,26,0.10) 0 1px, transparent 1px 18px),
            repeating-linear-gradient(90deg, rgba(22,21,26,0.10) 0 1px, transparent 1px 18px),
            linear-gradient(200deg, #F1EEE4, #FAFAF6 70%);
        }
        .pf-card[data-pattern="3"] .pf-card-art {
          background:
            radial-gradient(circle at 25% 30%, rgba(47,90,255,0.22), transparent 45%),
            radial-gradient(circle at 75% 70%, rgba(22,21,26,0.12), transparent 45%),
            linear-gradient(180deg, #FAFAF6, #F1EEE4);
        }
        .pf-card[data-pattern="4"] .pf-card-art {
          background:
            repeating-linear-gradient(45deg, rgba(22,21,26,0.08) 0 2px, transparent 2px 20px),
            linear-gradient(135deg, #EDF0FF, #FAFAF6);
        }
        .pf-card-meta {
          display: flex;
          align-items: baseline;
          justify-content: space-between;
          font-size: 12px;
          color: var(--graphite);
          margin-bottom: 6px;
        }
        .pf-card h3 { font-size: 20px; font-weight: 600; }
        .pf-card-sub { margin-top: 4px; font-size: 14px; color: var(--graphite); }
        .pf-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
        .pf-tag {
          font-size: 11px;
          background: var(--chip);
          border-radius: 999px;
          padding: 5px 10px;
          color: var(--ink);
        }

        /* ---------- About ---------- */
        .pf-about {
          display: grid;
          grid-template-columns: 1.2fr 1fr;
          gap: clamp(32px, 6vw, 64px);
        }
        .pf-bio { font-size: 16px; color: var(--graphite); max-width: 50ch; }
        .pf-about-block + .pf-about-block { margin-top: 28px; }
        .pf-about-label {
          font-size: 12px;
          color: var(--graphite);
          margin-bottom: 12px;
          display: block;
        }
        .pf-chip-row { display: flex; flex-wrap: wrap; gap: 8px; }
        .pf-chip {
          font-size: 13px;
          border: 1px solid var(--line);
          border-radius: 999px;
          padding: 7px 14px;
        }

        /* ---------- Process ---------- */
        .pf-process {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 28px;
        }
        .pf-process-item { border-top: 1px solid var(--line); padding-top: 20px; }
        .pf-process-n { font-size: 13px; color: var(--signal); display: block; margin-bottom: 10px; }
        .pf-process-item h3 { font-size: 18px; font-weight: 600; margin-bottom: 8px; }
        .pf-process-item p { font-size: 14px; color: var(--graphite); }

        /* ---------- Contact ---------- */
        .pf-contact-title {
          font-size: clamp(28px, 5vw, 48px);
          font-weight: 600;
          letter-spacing: -0.01em;
          max-width: 16ch;
        }
        .pf-contact-email {
          display: inline-block;
          margin-top: 22px;
          font-size: clamp(18px, 3vw, 24px);
          font-family: 'Space Grotesk', sans-serif;
          font-weight: 600;
          border-bottom: 2px solid var(--signal);
          padding-bottom: 4px;
        }
        .pf-contact-email:hover { color: var(--signal); }
        .pf-social-row {
          margin-top: 32px;
          display: flex;
          gap: 20px;
          font-size: 14px;
          color: var(--graphite);
        }
        .pf-social-row a:hover { color: var(--ink); }

        /* ---------- Footer ---------- */
        .pf-footer {
          padding-top: 28px;
          padding-bottom: 28px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-size: 12px;
          color: var(--graphite);
        }

        /* ---------- Responsive ---------- */
        @media (max-width: 760px) {
          .pf-work-grid { grid-template-columns: 1fr; }
          .pf-about { grid-template-columns: 1fr; }
          .pf-process { grid-template-columns: 1fr; }
          .pf-nav-links { gap: 14px; }
          .pf-hero-hint { display: none; }
        }
        @media (max-width: 520px) {
          .pf-nav-links span.pf-nav-hide-mobile { display: none; }
        }

        @media (prefers-reduced-motion: reduce) {
          .pf-root * { transition: none !important; animation: none !important; }
        }
      `}</style>

      {/* ---------------- Nav ---------------- */}
      <nav className="pf-nav">
        <div className="pf-wrap pf-nav-inner">
          <a href="#top" className="pf-logo">Nadia Putri</a>
          <div className="pf-nav-links">
            <a href="#work">Karya</a>
            <a href="#about" className="pf-nav-hide-mobile">Tentang</a>
            <a href="#process" className="pf-nav-hide-mobile">Proses</a>
            <a href="#contact" className="pf-nav-cta">Hubungi</a>
          </div>
        </div>
      </nav>

      {/* ---------------- Hero ---------------- */}
      <header
        id="top"
        ref={heroRef}
        className="pf-hero"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <div className="pf-wrap">
          <span className="pf-eyebrow pf-mono">PORTOFOLIO DESAIN — 2026</span>
          <h1>Nadia Putri</h1>
          <p className="pf-role">UI/UX Designer &amp; Visual Craft</p>
          <p className="pf-tagline">
            Saya merancang antarmuka yang terasa jelas sejak detik pertama —
            dibangun di atas grid yang rapi, jarak yang disengaja, dan detail
            yang tidak ditawar.
          </p>
          <div className="pf-hero-actions">
            <a href="#work" className="pf-btn pf-btn-solid">Lihat Karya</a>
            <a href="#contact" className="pf-btn pf-btn-ghost">Hubungi Saya</a>
          </div>
        </div>

        {guide && (
          <>
            <div className="pf-guide-line pf-guide-h" style={{ top: guide.y }} />
            <div className="pf-guide-line pf-guide-v" style={{ left: guide.x }} />
            <div
              className="pf-guide-badge pf-mono"
              style={{ left: guide.x, top: guide.y }}
            >
              X {Math.round(guide.x)} · Y {Math.round(guide.y)}
            </div>
          </>
        )}
        <span className="pf-hero-hint pf-mono">gerakkan kursor — semuanya presisi</span>
      </header>

      {/* ---------------- Work ---------------- */}
      <section id="work" className="pf-section">
        <div className="pf-wrap">
          <div className="pf-section-head">
            <span className="pf-eyebrow pf-mono">SELECTED WORK</span>
            <h2>Karya Terpilih</h2>
            <p className="pf-section-intro">
              Empat proyek yang mewakili cara saya bekerja: dari riset,
              struktur, sampai detail akhir.
            </p>
          </div>
          <div className="pf-work-grid">
            {projects.map((p) => (
              <article className="pf-card" data-pattern={p.pattern} key={p.id}>
                <div className="pf-card-art" />
                <div className="pf-card-meta pf-mono">
                  <span>{p.id}</span>
                  <span>{p.year}</span>
                </div>
                <h3>{p.title}</h3>
                <p className="pf-card-sub">{p.subtitle}</p>
                <div className="pf-tags">
                  {p.tags.map((t) => (
                    <span className="pf-tag" key={t}>{t}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- About ---------------- */}
      <section id="about" className="pf-section">
        <div className="pf-wrap pf-about">
          <div>
            <span className="pf-eyebrow pf-mono">TENTANG</span>
            <h2 style={{ marginBottom: 18 }}>Desainer yang percaya pada grid.</h2>
            <p className="pf-bio">
              Delapan tahun terakhir saya habiskan merancang produk digital —
              dari aplikasi perbankan hingga design system untuk tim yang
              berkembang cepat. Saya percaya desain yang baik jarang terlihat
              mencolok; ia terasa masuk akal, hampir tak terlihat, seperti
              seharusnya begitu dari awal. Di luar layar, saya suka menyusun
              ulang grid yang sama berkali-kali sampai terasa benar.
            </p>
          </div>
          <div>
            <div className="pf-about-block">
              <span className="pf-about-label pf-mono">KEAHLIAN</span>
              <div className="pf-chip-row">
                {skills.map((s) => (
                  <span className="pf-chip" key={s}>{s}</span>
                ))}
              </div>
            </div>
            <div className="pf-about-block">
              <span className="pf-about-label pf-mono">ALAT</span>
              <div className="pf-chip-row">
                {tools.map((t) => (
                  <span className="pf-chip" key={t}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Process ---------------- */}
      <section id="process" className="pf-section">
        <div className="pf-wrap">
          <div className="pf-section-head">
            <span className="pf-eyebrow pf-mono">CARA KERJA</span>
            <h2>Proses</h2>
          </div>
          <div className="pf-process">
            {process.map((step) => (
              <div className="pf-process-item" key={step.n}>
                <span className="pf-process-n pf-mono">{step.n}</span>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- Contact ---------------- */}
      <section id="contact" className="pf-section">
        <div className="pf-wrap">
          <span className="pf-eyebrow pf-mono">KONTAK</span>
          <h2 className="pf-contact-title">Punya proyek dalam pikiran?</h2>
          <a href="mailto:halo@nadiaputri.design" className="pf-contact-email">
            halo@nadiaputri.design
          </a>
          <div className="pf-social-row">
            <a href="#">Instagram</a>
            <a href="#">LinkedIn</a>
            <a href="#">Behance</a>
          </div>
        </div>
      </section>

      {/* ---------------- Footer ---------------- */}
      <footer className="pf-wrap pf-footer">
        <span>© 2026 Nadia Putri</span>
        <a href="#top" className="pf-mono">↑ kembali ke atas</a>
      </footer>
    </div>
  );
}