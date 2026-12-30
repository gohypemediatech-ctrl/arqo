"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  BACKYARD_USES,
  HOW_IT_WORKS_STEPS,
  NSW_APPROVAL_STEPS,
  NSW_DESIGNS,
  NSW_RULE_STATS,
  RANGE_TAGS,
  SITE_CHECK_STEPS,
  STATES,
  TRUST_ITEMS,
  TWO_60_AREA_SCHEDULE,
  TWO_60_HIGHLIGHTS,
  TWO_60_INCLUSIONS,
  TWO_60_STYLES,
  formatAUD,
  type RangeCategory,
  type StateId,
} from "./arqo-data";
import SiteInteractions from "./site-interactions";
import ArqoPreloader from "./arqo-preloader";

const FLOOR_PLAN_SVG = `
<svg viewBox="0 0 760 430" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="ARQO Two 60 floor plan — 12.00 m by 6.40 m">
  <style>
    .fp-line { stroke: currentColor; fill: none; }
    .fp-fill { fill: currentColor; fill-opacity: 0.04; stroke: currentColor; }
    .fp-deck { fill: currentColor; fill-opacity: 0.025; stroke: currentColor; stroke-dasharray: 4 4; }
    .fp-title { font-family: Poppins, sans-serif; font-size: 11px; letter-spacing: 2px; fill: currentColor; }
    .fp-dim { font-family: Poppins, sans-serif; font-size: 10px; letter-spacing: 1px; fill: currentColor; fill-opacity: 0.65; }
    .fp-measure { font-family: Poppins, sans-serif; font-size: 11px; letter-spacing: 1.5px; fill: currentColor; fill-opacity: 0.78; }
  </style>
  <!-- Top total width dimension -->
  <line x1="80" y1="30" x2="680" y2="30" class="fp-line" stroke-width="0.9" stroke-opacity="0.55" />
  <line x1="80" y1="22" x2="80" y2="38" class="fp-line" stroke-width="0.9" stroke-opacity="0.55" />
  <line x1="680" y1="22" x2="680" y2="38" class="fp-line" stroke-width="0.9" stroke-opacity="0.55" />
  <text x="380" y="21" text-anchor="middle" class="fp-measure">12.00 m</text>

  <!-- Right total depth dimension -->
  <line x1="712" y1="54" x2="712" y2="374" class="fp-line" stroke-width="0.9" stroke-opacity="0.55" />
  <line x1="704" y1="54" x2="720" y2="54" class="fp-line" stroke-width="0.9" stroke-opacity="0.55" />
  <line x1="704" y1="374" x2="720" y2="374" class="fp-line" stroke-width="0.9" stroke-opacity="0.55" />
  <text x="726" y="218" text-anchor="middle" class="fp-measure" transform="rotate(90 726 218)">6.40 m</text>

  <!-- Module 1: Bed 1 + Ensuite (left 4.0m = 200px) -->
  <rect x="80" y="54" width="200" height="72" class="fp-fill" stroke-width="1.5" />
  <text x="180" y="94" text-anchor="middle" class="fp-title">ENSUITE</text>

  <rect x="80" y="126" width="200" height="178" class="fp-fill" stroke-width="1.5" />
  <rect x="135" y="162" width="90" height="106" class="fp-line" stroke-width="0.8" stroke-opacity="0.45" />
  <text x="180" y="209" text-anchor="middle" class="fp-title">BED 1</text>
  <text x="180" y="228" text-anchor="middle" class="fp-dim">4.0 × 3.8</text>

  <rect x="80" y="304" width="200" height="70" class="fp-deck" stroke-width="1" />
  <text x="180" y="343" text-anchor="middle" class="fp-title">DECK</text>

  <!-- Module 2: Living · Kitchen (center 4.0m = 200px) -->
  <rect x="280" y="54" width="200" height="250" class="fp-fill" stroke-width="1.5" />
  <!-- Kitchen bench & FR -->
  <rect x="280" y="54" width="200" height="36" class="fp-line" stroke-width="0.8" stroke-opacity="0.55" />
  <rect x="286" y="59" width="32" height="26" class="fp-line" stroke-width="0.8" stroke-opacity="0.6" />
  <text x="302" y="76" text-anchor="middle" class="fp-dim">FR</text>
  <line x1="330" y1="72" x2="466" y2="72" class="fp-line" stroke-width="0.7" stroke-opacity="0.4" />
  <!-- Living label -->
  <text x="380" y="196" text-anchor="middle" class="fp-title">LIVING · KITCHEN</text>
  <text x="380" y="216" text-anchor="middle" class="fp-dim">4.0 × 5.0</text>
  <!-- Entry door swing -->
  <path d="M 358 304 A 24 24 0 0 1 382 280 L 382 304" class="fp-line" stroke-width="0.8" stroke-opacity="0.55" />

  <rect x="280" y="304" width="200" height="70" class="fp-deck" stroke-width="1" />
  <text x="380" y="343" text-anchor="middle" class="fp-title">PORCH</text>

  <!-- Module 3: Bed 2 + Bath (right 4.0m = 200px) -->
  <rect x="480" y="54" width="200" height="72" class="fp-fill" stroke-width="1.5" />
  <text x="580" y="94" text-anchor="middle" class="fp-title">BATH</text>

  <rect x="480" y="126" width="200" height="178" class="fp-fill" stroke-width="1.5" />
  <rect x="535" y="162" width="90" height="106" class="fp-line" stroke-width="0.8" stroke-opacity="0.45" />
  <text x="580" y="209" text-anchor="middle" class="fp-title">BED 2</text>
  <text x="580" y="228" text-anchor="middle" class="fp-dim">4.0 × 3.8</text>

  <rect x="480" y="304" width="200" height="70" class="fp-deck" stroke-width="1" />
  <text x="580" y="343" text-anchor="middle" class="fp-title">DECK</text>

  <!-- Outer structural frame emphasis -->
  <rect x="80" y="54" width="600" height="250" class="fp-line" stroke-width="2.2" />

  <!-- Module dividers labels -->
  <text x="180" y="400" text-anchor="middle" class="fp-dim">4.00 m</text>
  <text x="380" y="400" text-anchor="middle" class="fp-dim">4.00 m</text>
  <text x="580" y="400" text-anchor="middle" class="fp-dim">4.00 m</text>
</svg>
`.trim();

function splitWords(text: string) {
  return text.split(" ").map((word, index, array) => (
    <React.Fragment key={`${word}-${index}`}>
      <span className="w">{word}</span>
      {index < array.length - 1 ? " " : null}
    </React.Fragment>
  ));
}

export default function ArqoHome({ css }: { css: string }) {
  const [selectedState, setSelectedState] = useState<StateId>("nsw");
  const [rangeCategory, setRangeCategory] = useState<RangeCategory>("all");

  // ARQO Two 60 configurator
  const [selectedStyleId, setSelectedStyleId] = useState<string>("scandinavian");
  const [selectedInclusionId, setSelectedInclusionId] = useState<string>("core");

  // Rental yield calculator — defaults match the exact reference figures:
  // $550/wk × 50 wks = $27,500 gross; 15% running = $23,375 net; $199,900 + $15,000 = $214,900 → 12.8% / 10.9%
  const [selectedCalcPreset, setSelectedCalcPreset] = useState<string>("two-60");
  const [weeklyRent, setWeeklyRent] = useState<number>(550);
  const [weeksPerYear, setWeeksPerYear] = useState<number>(50);
  const [buildPrice, setBuildPrice] = useState<number>(199900);
  const [otherCosts, setOtherCosts] = useState<number>(15000);
  const [runningPct, setRunningPct] = useState<number>(15);

  // Quote comparison upload
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [quoteFile, setQuoteFile] = useState<File | null>(null);
  const [quoteError, setQuoteError] = useState<string>("");
  const [quoteDragging, setQuoteDragging] = useState<boolean>(false);
  const [quoteAddress, setQuoteAddress] = useState<string>("");
  const [quoteName, setQuoteName] = useState<string>("");
  const [quoteEmail, setQuoteEmail] = useState<string>("");
  const [quoteStatus, setQuoteStatus] = useState<string>("");

  const currentState = STATES.find((s) => s.id === selectedState) ?? STATES[0];
  const filteredDesigns = useMemo(
    () =>
      rangeCategory === "all"
        ? NSW_DESIGNS
        : NSW_DESIGNS.filter((d) => d.category === rangeCategory),
    [rangeCategory]
  );

  const activeStyle = TWO_60_STYLES.find((s) => s.id === selectedStyleId) ?? TWO_60_STYLES[0];
  const activeInclusion =
    TWO_60_INCLUSIONS.find((i) => i.id === selectedInclusionId) ?? TWO_60_INCLUSIONS[0];
  const two60Total = 199900 + activeStyle.delta + activeInclusion.delta;

  const grossRent = Math.max(0, weeklyRent) * Math.max(0, Math.min(52, weeksPerYear));
  const netRent = grossRent * Math.max(0, 1 - runningPct / 100);
  const totalCapital = Math.max(1, buildPrice + otherCosts);
  const grossYield = (grossRent / totalCapital) * 100;
  const netYield = (netRent / totalCapital) * 100;

  function applyCalcPreset(designId: string) {
    const design = NSW_DESIGNS.find((d) => d.id === designId);
    if (!design) return;
    setSelectedCalcPreset(design.id);
    setWeeklyRent(design.defaultWeeklyRent);
    setBuildPrice(design.price);
    setOtherCosts(design.defaultOtherCosts);
    setWeeksPerYear(50);
    setRunningPct(15);
  }

  function handleDownloadFloorPlan() {
    const win = window.open("", "_blank", "noopener,noreferrer,width=980,height=780");
    if (!win) return;
    const rowsHtml = TWO_60_AREA_SCHEDULE.map(
      (row) =>
        `<tr class="${row.total ? "total" : ""}"><td>${row.label}</td><td style="text-align:right">${row.area}</td></tr>`
    ).join("");
    win.document.write(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>ARQO Two 60 — Floor Plan</title>
  <style>
    body { font-family: Georgia, serif; color: #141414; margin: 40px; background: #fff; }
    h1 { font-weight: 300; font-size: 36px; margin: 0 0 8px; }
    .meta { font-family: Arial, sans-serif; font-size: 11px; letter-spacing: 0.2em; text-transform: uppercase; color: #666; margin-bottom: 24px; }
    .specs { display: flex; gap: 36px; border-top: 1px solid #ccc; border-bottom: 1px solid #ccc; padding: 14px 0; margin-bottom: 28px; font-family: Arial, sans-serif; font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; }
    table { width: 100%; border-collapse: collapse; margin-top: 24px; font-family: Arial, sans-serif; font-size: 13px; }
    td { padding: 8px 0; border-top: 1px solid #ddd; }
    tr.total td { font-weight: 700; border-top: 1px solid #141414; border-bottom: 1px solid #141414; }
    .note { margin-top: 24px; font-family: Arial, sans-serif; font-size: 11px; color: #666; }
  </style>
</head>
<body>
  <div class="meta">ARQO · Featured Design · New South Wales</div>
  <h1>ARQO Two 60</h1>
  <div class="specs">
    <span>2 Bed</span><span>2 Bath</span><span>60 m² Internal</span><span>12.0 × 5.0 m Footprint</span>
  </div>
  ${FLOOR_PLAN_SVG}
  <table>${rowsHtml}</table>
  <p class="note">Selected configuration: ${activeStyle.name} · ${activeInclusion.name} — From ${formatAUD(two60Total)} incl. GST. Site works, sewer connection and approvals quoted after the site check.</p>
  <script>window.onload = () => setTimeout(() => window.print(), 250);</script>
</body>
</html>`);
    win.document.close();
  }

  function acceptQuoteFile(file: File | undefined) {
    if (!file) return;
    const allowed = ["application/pdf", "image/jpeg", "image/png"];
    const extAllowed = /\.(pdf|jpe?g|png)$/i.test(file.name);
    if (!allowed.includes(file.type) && !extAllowed) {
      setQuoteFile(null);
      setQuoteError("Please upload a PDF, JPG or PNG file.");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setQuoteFile(null);
      setQuoteError("File must be 8 MB or smaller.");
      return;
    }
    setQuoteError("");
    setQuoteFile(file);
    setQuoteStatus("");
  }

  function handleQuoteSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!quoteFile) {
      setQuoteError("Please add your written quote (PDF, JPG or PNG, up to 8 MB).");
      return;
    }
    if (!quoteAddress.trim() || !quoteEmail.trim()) {
      setQuoteError("Please include your property address and email so we can reply.");
      return;
    }
    setQuoteError("");
    const subject = `Quote comparison — ${quoteAddress.trim()}`;
    const body = `Name: ${quoteName.trim() || "Not provided"}\nEmail: ${quoteEmail.trim()}\nProperty address: ${quoteAddress.trim()}\nQuote file to attach: ${quoteFile.name} (${(quoteFile.size / 1024 / 1024).toFixed(2)} MB)\n\nPlease attach the PDF/image file above to this email before sending.`;
    window.location.href = `mailto:hello@arqo.com.au?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setQuoteStatus(
      `Ready to send: your email draft references "${quoteFile.name}". Please attach that file in your email app before sending.`
    );
  }

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: css }} />
      <div className="site">
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        <header className="header">
          <a
            aria-current="page"
            href="#top"
            className="router-link-active router-link-exact-active header__logo"
            aria-label="ARQO, home"
          >
            <img
              className="logo-light"
              src="/brand/arqo-lockup-horizontal-reverse.svg"
              width={815}
              height={231}
              alt="ARQO"
            />
            <img
              className="logo-dark"
              src="/brand/arqo-lockup-horizontal.svg"
              width={815}
              height={231}
              alt=""
            />
          </a>

          <div className="header__actions">
            <button
              className="burger"
              type="button"
              aria-label="Menu"
              aria-expanded="false"
              aria-controls="nav"
            >
              <i />
              <i />
            </button>

            <nav id="nav" className="nav" aria-label="Main">
              <ul className="nav__list">
                <li>
                  <a href="#range" className="ulink">
                    Designs
                  </a>
                </li>
                <li>
                  <a href="#two-60" className="ulink">
                    Two 60
                  </a>
                </li>
                <li>
                  <a href="#calculator" className="ulink">
                    Calculator
                  </a>
                </li>
                <li>
                  <a href="#rules" className="ulink">
                    Rules
                  </a>
                </li>
                <li className="nav__cta-item">
                  <a href="#backyard" className="nav__cta">
                    <span>Check my backyard</span>
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </header>

        <main id="main" tabIndex={-1}>
          <div id="top">
            <ArqoPreloader />

            <section className="hero" data-wa-hide aria-label="Introduction">
              <div className="hero__media">
                <img
                  src="/media/2025/01/Maldives_EXT02_1BR-Entrance_Carl-Williams-Visualisation_01-1536x1152.webp"
                  alt="ARQO architectural granny flat pavilion"
                  fetchPriority="high"
                />
              </div>
              <div className="hero__shade" />
              <div className="hero__content">
                <div data-hero-lines>
                  <div className="hero__meta-row" data-hero-fade>
                    <span className="chapeau">Studios &amp; granny flats · 24–70 m²</span>
                    <span className="chapeau hero__meta-sep" aria-hidden="true">
                      /
                    </span>
                    <span className="chapeau">NSW · WA · QLD &amp; VIC coming soon</span>
                  </div>
                  <h1 className="hero__title title-caps">
                    <span className="sr-only">More home. Less mortgage.</span>
                    <span className="line" aria-hidden="true">
                      <span>More home.</span>
                    </span>
                    <span className="line" aria-hidden="true">
                      <span>
                        <em>Less</em> mortgage.
                      </span>
                    </span>
                  </h1>
                </div>
                <div className="hero__aside">
                  <span className="scrollcue" data-hero-fade aria-hidden="true">
                    Explore <i />
                  </span>
                </div>
              </div>
            </section>
          </div>

          {/* ── Manifesto / Intro ── */}
          <section id="why" className="manifesto" aria-labelledby="manifesto-title">
            <div className="manifesto__head">
              <span className="chapeau" data-fade>
                Studios &amp; granny flats · 24–70 m²
              </span>
              <span className="chapeau" data-fade>
                NSW · WA · QLD &amp; VIC coming soon
              </span>
            </div>

            <h2 id="manifesto-title" className="manifesto__big manifesto__big--arqo title-caps">
              <span className="row--1 row">Your tenants enjoy luxury living.</span>
              <span className="row--2 row">You enjoy the best possible rent.</span>
            </h2>

            <div className="manifesto__grid">
              <figure className="manifesto__portrait frame" data-reveal data-parallax>
                <picture>
                  <img
                    src="/media/2026/10/balma-04-entrance-1580x2048.webp"
                    width={1580}
                    height={2048}
                    alt="ARQO architectural interior timber detailing"
                    loading="lazy"
                    decoding="async"
                  />
                </picture>
              </figure>
              <p className="manifesto__caption caption" data-fade>
                Architecturally designed · Fixed-price HIA contract
              </p>

              <div className="manifesto__text">
                <p className="lead" data-words>
                  {splitWords(
                    "ARQO designs and builds self-contained granny flats and studios that add a real home to your block, and a second income that can help pay off your mortgage."
                  )}
                  <span className="w-para" aria-hidden="true" />
                  {splitWords(
                    "Australia is short of homes. Many backyards aren’t. A granny flat adds a home on land that already has roads, water, power and transport: no new subdivision, no waiting years for a suburb to be built."
                  )}
                </p>
                <div className="body-copy" data-fade>
                  <p>
                    For you, it turns unused space into an asset: a rental that earns every week, a
                    place for ageing parents or grown-up kids, or a studio to work from.
                  </p>
                </div>
                <div className="manifesto__actions">
                  <a href="#range" className="pill pill--auto" data-fade>
                    <span>See the range</span>
                  </a>
                </div>
              </div>
            </div>
          </section>

          {/* ── Trust / Warranties / On-time Promise (reuses .figures) ── */}
          <section className="figures figures--compact" aria-label="Builder guarantees">
            <div
              className="figures__list"
              data-count="3"
              style={{ ["--figures-count" as string]: 3 }}
            >
              {TRUST_ITEMS.map((item) => (
                <div className="figure" key={item.label}>
                  <div className="figure__num">
                    <span data-odometer>{item.metric}</span>
                    <small>{item.unit}</small>
                  </div>
                  <p className="figure__label">
                    <strong>{item.label}</strong>
                    <span>{item.body}</span>
                    <span className="figure__note">{item.note}</span>
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* ── One backyard. Three ways to use it. (reuses .wedo dark showcase) ── */}
          <section
            id="uses"
            className="wedo"
            data-wedo
            data-theme="dark"
            data-theme-start="top 92%"
            aria-labelledby="wedo-title"
          >
            <div
              className="wedo__stage wedo__stage--arqo"
              style={{
                ["--wedo-fit" as string]: "6.8vw",
                ["--wedo-fit-m" as string]: "18vw",
              }}
            >
              <div className="wedo__media" aria-hidden="true">
                {BACKYARD_USES.map((use) => (
                  <div
                    key={use.id}
                    className="wedo__img"
                    data-cat={use.id}
                  >
                    <picture>
                      <img src={use.image} alt="" loading="lazy" decoding="async" />
                    </picture>
                  </div>
                ))}
                <div className="wedo__veil" />
              </div>

              <h2 id="wedo-title" className="sr-only">
                One backyard. Three ways to use it.
              </h2>
              <span className="wedo__word wedo__word--1" aria-hidden="true">
                One
              </span>
              <span className="wedo__word wedo__word--2" aria-hidden="true">
                Backyard
              </span>

              <ul className="wedo__items">
                {BACKYARD_USES.map((use) => (
                  <li className="wedo__item" key={use.id}>
                    <a href="#range" data-cat={use.id}>
                      {use.eyebrow}
                    </a>
                  </li>
                ))}
              </ul>

              <div className="wedo__descriptions">
                {BACKYARD_USES.map((use) => (
                  <button
                    key={use.id}
                    type="button"
                    className="wedo__desc"
                  >
                    <span className="wedo__desc-media" aria-hidden="true">
                      <img src={use.image} alt="" loading="lazy" decoding="async" />
                    </span>
                    <strong>
                      {use.num} · {use.eyebrow}
                    </strong>
                    <em>{use.title}</em>
                    <span>{use.body}</span>
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* ── Designs, Prices & Rules by State ── */}
          <section id="range" className="arqo-section" aria-labelledby="range-title">
            <div className="arqo-head">
              <div className="arqo-head__main">
                <span className="chapeau" data-fade>
                  Designs, prices &amp; rules by state
                </span>
                <h2 id="range-title" className="title-caps" data-fade>
                  {currentState.rangeHeadline}
                </h2>
              </div>
              <p className="body-copy arqo-head__aside" data-fade>
                {currentState.rangeSubcopy}
              </p>
            </div>

            <span className="chapeau" style={{ marginBottom: 14 }}>
              Your state
            </span>
            <div className="state-picker" role="group" aria-label="Select your state">
              {STATES.map((state) => (
                <button
                  key={state.id}
                  type="button"
                  className="state-picker__btn"
                  aria-pressed={selectedState === state.id}
                  onClick={() => setSelectedState(state.id)}
                >
                  <strong>{state.name}</strong>
                  <span>{state.region}</span>
                </button>
              ))}
            </div>

            <div className="range-bar">
              <div>
                <span className="chapeau" style={{ marginBottom: 8 }}>
                  5 designs in NSW.
                </span>
                <h3 className="title-caps">Studios &amp; granny flats.</h3>
              </div>

              <div className="filter-tabs" role="group" aria-label="Filter designs by type">
                <button
                  type="button"
                  className="filter-tab"
                  aria-pressed={rangeCategory === "all"}
                  onClick={() => setRangeCategory("all")}
                >
                  All
                </button>
                <button
                  type="button"
                  className="filter-tab"
                  aria-pressed={rangeCategory === "studio"}
                  onClick={() => setRangeCategory("studio")}
                >
                  Studios
                </button>
                <button
                  type="button"
                  className="filter-tab"
                  aria-pressed={rangeCategory === "granny-flat"}
                  onClick={() => setRangeCategory("granny-flat")}
                >
                  Granny flats
                </button>
              </div>
            </div>

            <div className="range-grid">
              {filteredDesigns.map((design) => (
                <article className="range-card" key={design.id}>
                  <div className="range-card__media">
                    <img
                      src={design.image}
                      alt={design.imageAlt}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="range-card__badge">Render</span>
                  </div>

                  <div className="range-card__meta">
                    <span>{design.categoryLabel}</span>
                    <span>{design.state}</span>
                  </div>

                  <div className="range-card__title">
                    <h4>{design.name}</h4>
                    <span className="chapeau">{design.areaLabel}</span>
                  </div>

                  <p className="range-card__summary">{design.summary}</p>

                  <div className="range-card__foot">
                    <span className="range-card__spec">{design.spec}</span>
                    <span className="range-card__price">
                      <small>From</small>
                      {formatAUD(design.price)}
                    </span>
                  </div>
                </article>
              ))}
            </div>

            <div className="range-meta-strip">
              {RANGE_TAGS.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <p className="range-disclaimer">
              New South Wales from-prices include GST. Site works, sewer and stormwater connection,
              retaining and approval fees are itemised in your fixed quote after the free site
              check.
            </p>
          </section>

          {/* ── Signature Pinned Scroll Wipe Showcase (reuses .featured) ── */}
          <section
            id="featured"
            className="featured"
            data-featured
            data-theme="dark"
            aria-labelledby="featured-title"
          >
            <div className="featured__intro">
              <div className="featured__intro-head">
                <span className="chapeau" data-fade>
                  5 designs in NSW
                </span>
                <h2 id="featured-title" className="title-caps" data-lines>
                  <span className="line">
                    <span>Studios &amp;</span>
                  </span>
                  <span className="line">
                    <span>granny flats.</span>
                  </span>
                </h2>
              </div>
              <p className="body-copy" data-fade>
                Up to 60 m² in NSW. Design &amp; drafting, approvals managed, fixed-price HIA
                contract.
              </p>
            </div>

            <div className="featured__stage" data-wa-hide>
              {NSW_DESIGNS.map((design) => (
                <article className="fslide" aria-label={design.name} key={design.id}>
                  <div className="fslide__media">
                    <picture>
                      <img
                        src={design.image}
                        alt={design.imageAlt}
                        loading="lazy"
                        decoding="async"
                      />
                    </picture>
                  </div>
                  <div className="fslide__shade" />
                  <div className="fslide__content">
                    <div>
                      <span className="chapeau">
                        {design.categoryLabel} · {design.areaLabel} · {design.spec}
                      </span>
                      <h3 className="fslide__title title-caps">
                        <span className="line">
                          <span>{design.name}</span>
                        </span>
                      </h3>
                    </div>
                    <div className="fslide__meta">
                      <a href="#two-60" className="pill pill--light">
                        <span>From {formatAUD(design.price)}</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}

              <div className="featured__hud" aria-hidden="true">
                <span className="featured__count">
                  <b data-current>01</b> / 05
                </span>
                <span className="featured__bar">
                  <i />
                </span>
              </div>
            </div>
          </section>

          {/* ── Featured Design · New South Wales: ARQO Two 60 ── */}
          <section id="two-60" className="arqo-section" aria-labelledby="two60-title">
            <div className="arqo-head">
              <div className="arqo-head__main">
                <span className="chapeau" data-fade>
                  Featured design · New South Wales
                </span>
                <h2 id="two60-title" className="title-caps" data-fade>
                  ARQO Two 60
                </h2>
              </div>
              <p className="body-copy arqo-head__aside" data-fade>
                The same three-module layout sized for NSW: two bedrooms, an ensuite plus bathroom,
                and living in the middle.
              </p>
            </div>

            <div className="two60-specs">
              <div className="two60-spec">
                <strong>2</strong>
                <span>Bed</span>
              </div>
              <div className="two60-spec">
                <strong>2</strong>
                <span>Bath</span>
              </div>
              <div className="two60-spec">
                <strong>60 m²</strong>
                <span>Internal</span>
              </div>
              <div className="two60-spec">
                <strong>12.0 × 5.0 m</strong>
                <span>Footprint</span>
              </div>
            </div>

            <div className="two60-grid">
              <div className="two60-visuals">
                <div>
                  <div className="two60-render frame">
                    <img
                      src={activeStyle.image}
                      alt={activeStyle.imageAlt}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <p className="caption two60-caption">
                    Scandinavian style shown on the ARQO Two 70. Concept render: materials and
                    landscaping indicative.
                  </p>
                </div>

                <div className="floorplan-card">
                  <div className="floorplan-card__head">
                    <span className="chapeau">Floor plan</span>
                    <span className="caption">12.00 m × 6.40 m</span>
                  </div>
                  <div
                    className="floorplan-svg"
                    dangerouslySetInnerHTML={{ __html: FLOOR_PLAN_SVG }}
                  />
                </div>

                <div className="two60-details-row">
                  <div className="two60-list">
                    <h4>Designed to lease</h4>
                    <ul>
                      {TWO_60_HIGHLIGHTS.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="area-schedule">
                    <h4>Area schedule</h4>
                    {TWO_60_AREA_SCHEDULE.map((row) => (
                      <div
                        key={row.label}
                        className={`area-schedule__row${row.total ? " area-schedule__row--total" : ""}`}
                      >
                        <span>{row.label}</span>
                        <span>{row.area}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <aside className="two60-config" aria-label="Configure ARQO Two 60">
                <div className="config-group">
                  <span className="config-group__label">1 · Style</span>
                  {TWO_60_STYLES.map((style) => (
                    <button
                      key={style.id}
                      type="button"
                      className="config-option"
                      aria-pressed={selectedStyleId === style.id}
                      onClick={() => setSelectedStyleId(style.id)}
                    >
                      <span>
                        <strong>{style.name}</strong>
                        <small>{style.description}</small>
                      </span>
                      <span className="config-option__price">
                        {style.delta === 0 ? "Included" : `+${formatAUD(style.delta)}`}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="config-group">
                  <span className="config-group__label">2 · Inclusions</span>
                  {TWO_60_INCLUSIONS.map((inc) => (
                    <button
                      key={inc.id}
                      type="button"
                      className="config-option"
                      aria-pressed={selectedInclusionId === inc.id}
                      onClick={() => setSelectedInclusionId(inc.id)}
                    >
                      <span>
                        <strong>{inc.name}</strong>
                        <small>{inc.description}</small>
                      </span>
                      <span className="config-option__price">
                        {inc.delta === 0 ? "Included" : `+${formatAUD(inc.delta)}`}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="config-price-box">
                  <span className="chapeau">From-price</span>
                  <div className="config-price-box__num">{formatAUD(two60Total)}</div>
                  <p className="config-price-box__note">
                    Incl. GST. Site works, sewer connection and approvals quoted after the site
                    check.
                  </p>
                  <div className="config-actions">
                    <a href="#contact" className="pill pill--auto">
                      <span>Free site check</span>
                    </a>
                    <button
                      type="button"
                      className="pill pill--auto"
                      onClick={handleDownloadFloorPlan}
                    >
                      <span>Download floor plan (PDF)</span>
                    </button>
                  </div>
                </div>
              </aside>
            </div>
          </section>

          {/* ── What fits your backyard? ── */}
          <section
            id="backyard"
            className="arqo-section arqo-section--dark"
            data-theme="dark"
            aria-labelledby="backyard-title"
          >
            <div className="arqo-head">
              <div className="arqo-head__main">
                <span className="chapeau" data-fade>
                  Free site check
                </span>
                <h2 id="backyard-title" className="title-caps" data-fade>
                  What fits your backyard?
                </h2>
              </div>
              <p className="body-copy arqo-head__aside" data-fade>
                Send us your address. We’ll check which layouts fit, and how your site affects the
                price, before we give you a detailed quote.
              </p>
            </div>

            <div className="steps-grid">
              {SITE_CHECK_STEPS.map((step) => (
                <div className="step-item" key={step.num}>
                  <div className="step-item__num">{step.num}</div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ── Rental yield calculator ── */}
          <section id="calculator" className="arqo-section" aria-labelledby="calc-title">
            <div className="arqo-head">
              <div className="arqo-head__main">
                <span className="chapeau" data-fade>
                  Estimate your return
                </span>
                <h2 id="calc-title" className="title-caps" data-fade>
                  Rental yield calculator.
                </h2>
              </div>
              <p className="body-copy arqo-head__aside" data-fade>
                Change the example figures to your own. Use rents for similar granny flats near you;
                we’ll include a local rental appraisal with your quote.
              </p>
            </div>

            <div className="calc-grid">
              <div className="calc-inputs">
                <span className="chapeau">Start from a design</span>
                <div className="calc-presets" role="group" aria-label="Choose a starting design">
                  {NSW_DESIGNS.map((design) => (
                    <button
                      key={design.id}
                      type="button"
                      className="filter-tab"
                      aria-pressed={selectedCalcPreset === design.id}
                      onClick={() => applyCalcPreset(design.id)}
                    >
                      {design.shortLabel}
                    </button>
                  ))}
                </div>

                <div className="calc-fields">
                  <div className="field-group">
                    <label htmlFor="calc-weekly-rent">Weekly rent ($)</label>
                    <input
                      id="calc-weekly-rent"
                      type="number"
                      min={0}
                      step={10}
                      value={weeklyRent}
                      onChange={(e) => setWeeklyRent(Number(e.target.value) || 0)}
                    />
                  </div>
                  <div className="field-group">
                    <label htmlFor="calc-weeks">Weeks let per year</label>
                    <input
                      id="calc-weeks"
                      type="number"
                      min={1}
                      max={52}
                      value={weeksPerYear}
                      onChange={(e) => setWeeksPerYear(Number(e.target.value) || 0)}
                    />
                  </div>
                  <div className="field-group">
                    <label htmlFor="calc-build-price">Build price ($)</label>
                    <input
                      id="calc-build-price"
                      type="number"
                      min={0}
                      step={1000}
                      value={buildPrice}
                      onChange={(e) => setBuildPrice(Number(e.target.value) || 0)}
                    />
                  </div>
                  <div className="field-group">
                    <label htmlFor="calc-other-costs">Other one-off costs ($)</label>
                    <input
                      id="calc-other-costs"
                      type="number"
                      min={0}
                      step={500}
                      value={otherCosts}
                      onChange={(e) => setOtherCosts(Number(e.target.value) || 0)}
                    />
                  </div>
                  <div className="field-group">
                    <label htmlFor="calc-running">Running costs (% of rent)</label>
                    <input
                      id="calc-running"
                      type="number"
                      min={0}
                      max={100}
                      step={1}
                      value={runningPct}
                      onChange={(e) => setRunningPct(Number(e.target.value) || 0)}
                    />
                  </div>
                </div>

                <p className="calc-disclaimer">
                  Estimates only. They leave out land value, loan costs and tax. This is general
                  information, not financial advice: speak to your accountant or broker.
                </p>
              </div>

              <div className="calc-results" aria-live="polite">
                <div className="calc-result">
                  <div className="calc-result__label">Gross rent / year</div>
                  <div className="calc-result__value">{formatAUD(grossRent)}</div>
                </div>
                <div className="calc-result">
                  <div className="calc-result__label">Net rent / year</div>
                  <div className="calc-result__value">{formatAUD(netRent)}</div>
                </div>
                <div className="calc-result">
                  <div className="calc-result__label">Gross yield</div>
                  <div className="calc-result__value">{grossYield.toFixed(1)}%</div>
                </div>
                <div className="calc-result">
                  <div className="calc-result__label">Net yield</div>
                  <div className="calc-result__value">{netYield.toFixed(1)}%</div>
                </div>
              </div>
            </div>
          </section>

          {/* ── Quote Band (reuses exact .quote full-bleed parallax section) ── */}
          <section className="quote" aria-label="Quote">
            <div className="frame" data-parallax>
              <picture>
                <img
                  src="/media/2025/01/Maldives_EXT03_1BR-Bathroom_Carl-Williams-Visualisation_01-1536x1152.webp"
                  width={1536}
                  height={1152}
                  alt="ARQO architectural bathroom pavilion surrounded by greenery"
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </div>
            <div className="quote__shade" />
            <blockquote data-lines>
              <p>
                <span className="line">
                  <span>Your tenants enjoy luxury living.</span>
                </span>
                <span className="line">
                  <span>
                    <em>You enjoy the best possible rent.</em>
                  </span>
                </span>
              </p>
            </blockquote>
            <span className="caption">ARQO · Fixed-price, licensed &amp; insured</span>
          </section>

          {/* ── Already have a quote? ── */}
          <section
            id="compare"
            className="arqo-section"
            aria-labelledby="compare-title"
          >
            <div className="quote-compare-grid">
              <div className="quote-compare__copy">
                <span className="chapeau" data-fade>
                  Quote review
                </span>
                <h2 id="compare-title" className="title-caps" data-fade>
                  Already have a quote?
                </h2>
                <p className="body-copy" style={{ marginTop: 24 }} data-fade>
                  Upload a written quote from another builder. We’ll compare scope, inclusions and
                  exclusions line by line and reply in writing, so you know exactly what you’re
                  comparing.
                </p>
                <p className="caption" style={{ marginTop: 20 }}>
                  PDF, JPG or PNG, up to 8 MB. A lower price isn’t guaranteed; a clear answer is.
                </p>
              </div>

              <form className="quote-compare__form" onSubmit={handleQuoteSubmit} noValidate>
                <div
                  className={`dropzone${quoteDragging ? " is-dragging" : ""}`}
                  role="button"
                  tabIndex={0}
                  onClick={() => fileInputRef.current?.click()}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      fileInputRef.current?.click();
                    }
                  }}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setQuoteDragging(true);
                  }}
                  onDragLeave={() => setQuoteDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setQuoteDragging(false);
                    acceptQuoteFile(e.dataTransfer.files?.[0]);
                  }}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                    hidden
                    onChange={(e) => acceptQuoteFile(e.target.files?.[0])}
                  />
                  <div className="dropzone__title">Drop your quote here</div>
                  <div className="dropzone__sub">
                    Add your property address and contact details so we can reply.
                  </div>
                  {quoteFile ? (
                    <div className="dropzone__file">
                      Selected: {quoteFile.name} ({(quoteFile.size / 1024 / 1024).toFixed(2)} MB)
                    </div>
                  ) : null}
                </div>

                <div className="quote-form__fields">
                  <div className="field-group field-group--sans field-group--full">
                    <label htmlFor="quote-address">Property address</label>
                    <input
                      id="quote-address"
                      type="text"
                      placeholder="Street, suburb, NSW"
                      value={quoteAddress}
                      onChange={(e) => setQuoteAddress(e.target.value)}
                    />
                  </div>
                  <div className="field-group field-group--sans">
                    <label htmlFor="quote-name">Your name</label>
                    <input
                      id="quote-name"
                      type="text"
                      placeholder="Full name"
                      value={quoteName}
                      onChange={(e) => setQuoteName(e.target.value)}
                    />
                  </div>
                  <div className="field-group field-group--sans">
                    <label htmlFor="quote-email">Email</label>
                    <input
                      id="quote-email"
                      type="email"
                      placeholder="you@example.com"
                      value={quoteEmail}
                      onChange={(e) => setQuoteEmail(e.target.value)}
                    />
                  </div>
                </div>

                <button type="submit" className="pill pill--auto">
                  <span>Upload a quote</span>
                </button>

                {quoteError ? (
                  <p className="form-status" role="alert">
                    {quoteError}
                  </p>
                ) : null}
                {quoteStatus ? (
                  <p className="form-status" role="status">
                    {quoteStatus}
                  </p>
                ) : null}
              </form>
            </div>
          </section>

          {/* ── How it works ── */}
          <section id="how-it-works" className="arqo-section" aria-labelledby="hiw-title">
            <div className="arqo-head">
              <div className="arqo-head__main">
                <span className="chapeau" data-fade>
                  How it works
                </span>
                <h2 id="hiw-title" className="title-caps" data-fade>
                  One team, start to keys.
                </h2>
              </div>
              <p className="body-copy arqo-head__aside" data-fade>
                From your free backyard check to handover pack and aftercare portal.
              </p>
            </div>

            <div className="steps-grid">
              {HOW_IT_WORKS_STEPS.map((step) => (
                <div className="step-item" key={step.num}>
                  <div className="step-item__num">{step.num}</div>
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ── The rules where you live, in plain English ── */}
          <section
            id="rules"
            className="arqo-section arqo-section--rule-top"
            aria-labelledby="rules-title"
          >
            <div className="arqo-head">
              <div className="arqo-head__main">
                <span className="chapeau" data-fade>
                  Approvals &amp; planning
                </span>
                <h2 id="rules-title" className="title-caps" data-fade>
                  The rules where you live, in plain English.
                </h2>
              </div>
              <p className="body-copy arqo-head__aside" data-fade>
                {currentState.rulesIntro}
              </p>
            </div>

            <span className="chapeau" style={{ marginBottom: 14 }}>
              Your state
            </span>
            <div className="state-picker" role="group" aria-label="Select your state for rules">
              {STATES.map((state) => (
                <button
                  key={state.id}
                  type="button"
                  className="state-picker__btn"
                  aria-pressed={selectedState === state.id}
                  onClick={() => setSelectedState(state.id)}
                >
                  <strong>{state.name}</strong>
                  <span>{state.region}</span>
                </button>
              ))}
            </div>

            {currentState.rulesNote ? (
              <p className="range-disclaimer" style={{ marginTop: -24, marginBottom: 32 }}>
                {currentState.rulesNote}
              </p>
            ) : null}

            <div className="rules-stats">
              {NSW_RULE_STATS.map((stat) => (
                <div className="rules-stat" key={stat.value}>
                  <div className="rules-stat__value">{stat.value}</div>
                  <p>{stat.body}</p>
                </div>
              ))}
            </div>

            <h3 className="approval-path__title">{currentState.approvalPathTitle}</h3>
            <div className="approval-grid">
              {NSW_APPROVAL_STEPS.map((step) => (
                <div className="approval-step" key={step.num}>
                  <div className="approval-step__num">{step.num}</div>
                  <h4>{step.title}</h4>
                  <p>{step.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ── Contact (reuses exact .contact dark band) ── */}
          <section
            id="contact"
            className="contact"
            data-theme="dark"
            aria-labelledby="contact-title"
          >
            <div className="contact__bg frame" data-parallax>
              <picture>
                <img
                  src="/media/capezzone-v2/footer-cover-1536x1024.webp"
                  width={1536}
                  height={1024}
                  alt=""
                  loading="lazy"
                  decoding="async"
                />
              </picture>
            </div>
            <div className="contact__veil" />

            <span className="chapeau" data-fade>
              Free site check
            </span>
            <div className="contact__head">
              <a
                id="contact-title"
                className="contact__mega"
                href="mailto:hello@arqo.com.au"
                style={{ ["--mega-fit" as string]: 0.92 }}
                data-lines
                aria-label="Check my backyard: write to hello@arqo.com.au"
              >
                <span className="line">
                  <span>
                    <span>
                      Check my <em>backyard</em>
                    </span>
                    <svg
                      className="arrow"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="0.7"
                      aria-hidden="true"
                    >
                      <path d="M4 20 20 4M7 4h13v13" />
                    </svg>
                  </span>
                </span>
              </a>
              <p className="contact__intro" data-fade>
                Send us your address. We’ll check which layouts fit, and how your site affects the
                price, before we give you a detailed quote.
              </p>
            </div>

            <div className="contact__grid">
              <div className="contact__col" data-fade>
                <strong>New enquiries</strong>
                <a className="ulink" href="mailto:hello@arqo.com.au">
                  hello@arqo.com.au
                </a>
                <br />
                <a className="ulink" href="tel:1300027768">
                  1300 ARQO AU
                </a>
              </div>
              <div className="contact__col" data-fade>
                <strong>Where we build</strong>
                <div className="contact__offices contact__offices--single">
                  <address>
                    <span>New South Wales</span>
                    Sydney metro &amp; regional
                  </address>
                </div>
              </div>
              <div className="contact__col contact__col--studios" data-fade>
                <strong>Also building in</strong>
                <div className="contact__offices">
                  <address>
                    <span>Western Australia</span>
                    Perth metro
                  </address>
                  <address>
                    <span>QLD &amp; VIC</span>
                    Coming soon
                  </address>
                </div>
              </div>
              <div className="contact__col contact__col--cta" data-fade>
                <a href="mailto:hello@arqo.com.au?subject=Free%20site%20check" className="pill pill--light">
                  <span>Free site check</span>
                </a>
              </div>
            </div>
          </section>
        </main>

        <footer className="footer">
          <div className="footer__row">
            <a
              aria-current="page"
              href="#top"
              className="router-link-active router-link-exact-active footer__brand"
              aria-label="ARQO, home"
            >
              <img
                src="/brand/arqo-lockup-horizontal-reverse.svg"
                width={815}
                height={231}
                alt="ARQO"
                loading="lazy"
              />
            </a>
            <p className="footer__legal">
              <span>© 2027 ARQO · Licence [LIC. NO.]</span>
              <span className="footer__sep" aria-hidden="true">
                |
              </span>
              <a href="#rules">NSW &amp; WA rules</a>
              <span className="footer__sep" aria-hidden="true">
                |
              </span>
              <a href="#compare">Compare a quote</a>
            </p>
          </div>
        </footer>
      </div>
      <SiteInteractions language="en" route="/" />
    </>
  );
}
