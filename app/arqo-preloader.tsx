"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

type Phase = "loading" | "holding" | "docking" | "done";

const LETTERS = ["A", "R", "Q", "O"] as const;

function easeInOutQuad(t: number): number {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

export default function ArqoPreloader() {
  const [phase, setPhase] = useState<Phase>("loading");
  const rootRef = useRef<HTMLDivElement | null>(null);
  const letterRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const timersRef = useRef<number[]>([]);
  const rafRef = useRef<number>(0);

  const finish = useCallback(() => {
    document.body.classList.remove("arqo-preload-active", "arqo-preload-docking");
    setPhase("done");
  }, []);

  const triggerDock = useCallback(() => {
    const root = rootRef.current;
    const logo = document.querySelector<HTMLElement>(".header__logo");
    if (!root || !logo) {
      finish();
      return;
    }

    const logoRect = logo.getBoundingClientRect();
    // Target the wordmark area right of the arch mark inside the horizontal lockup
    const targetLeft = logoRect.left + logoRect.width * 0.28;
    const targetWidth = logoRect.width * 0.7;
    const targetCenterY = logoRect.top + logoRect.height / 2;
    const targetHeight = Math.max(14, logoRect.height * 0.44);

    // Compute pixel-exact transform for each letter into the ARQO header wordmark slot
    LETTERS.forEach((_, i) => {
      const el = letterRefs.current[i];
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const currentCenterX = rect.left + rect.width / 2;
      const currentCenterY = rect.top + rect.height / 2;

      const slotStep = targetWidth / 4;
      const destCenterX = targetLeft + slotStep * i + slotStep * 0.5;
      const destScale = Math.min(1, targetHeight / Math.max(1, rect.height));

      const dx = destCenterX - currentCenterX;
      const dy = targetCenterY - currentCenterY;

      // Freeze current spread transform cleanly, then transition to docked spot
      el.style.setProperty("--dock-x", `${dx.toFixed(2)}px`);
      el.style.setProperty("--dock-y", `${dy.toFixed(2)}px`);
      el.style.setProperty("--dock-s", `${destScale.toFixed(4)}`);
    });

    document.body.classList.add("arqo-preload-docking");
    setPhase("docking");

    const t = window.setTimeout(finish, 1150);
    timersRef.current.push(t);
  }, [finish]);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      const t = window.setTimeout(finish, 0);
      return () => window.clearTimeout(t);
    }

    document.body.classList.add("arqo-preload-active");
    const timers = timersRef.current;

    const root = rootRef.current;
    const loadDuration = 1450; // matches aircenter.space ~1.5s progress fill
    const holdDuration = 550; // crisp hold showing A — R — Q — O spread full width
    const start = performance.now();

    const tick = (now: number) => {
      const raw = Math.min(1, (now - start) / loadDuration);
      const p = easeInOutQuad(raw);
      const pFast = easeInOutQuad(Math.min(1, raw * 1.45));
      const pMid1 = easeInOutQuad(Math.min(1, raw * 1.25));
      const pMid2 = easeInOutQuad(Math.min(1, raw * 1.1));

      if (root) {
        root.style.setProperty("--p", p.toFixed(4));
        root.style.setProperty("--p-0", pFast.toFixed(4));
        root.style.setProperty("--p-1", pMid1.toFixed(4));
        root.style.setProperty("--p-2", pMid2.toFixed(4));
        root.style.setProperty("--p-3", p.toFixed(4));
      }

      if (raw < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setPhase("holding");
        const holdTimer = window.setTimeout(() => {
          triggerDock();
        }, holdDuration);
        timers.push(holdTimer);
      }
    };

    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      timers.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
      document.body.classList.remove("arqo-preload-active", "arqo-preload-docking");
    };
  }, [finish, triggerDock]);

  function handleSkip() {
    cancelAnimationFrame(rafRef.current);
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    const root = rootRef.current;
    if (root) {
      root.style.setProperty("--p", "1");
      root.style.setProperty("--p-0", "1");
      root.style.setProperty("--p-1", "1");
      root.style.setProperty("--p-2", "1");
      root.style.setProperty("--p-3", "1");
    }
    triggerDock();
  }

  if (phase === "done") return null;

  return (
    <div
      ref={rootRef}
      id="intro"
      data-react-intro
      className={`air-preload air-preload--${phase}`}
      aria-hidden="true"
    >
      <div className="air-preload__bg" />
      <div className="air-preload__bar" />

      <div className="air-preload__row">
        {LETTERS.map((letter, index) => (
          <span
            key={letter}
            ref={(el) => {
              letterRefs.current[index] = el;
            }}
            className={`air-preload__letter air-preload__letter--${index}`}
          >
            {letter}
          </span>
        ))}
      </div>

      {phase !== "docking" ? (
        <button
          type="button"
          className="air-preload__skip"
          onClick={handleSkip}
        >
          Skip
        </button>
      ) : null}
    </div>
  );
}
