"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function SiteInteractions({ language, route }: { language: string; route: string }) {
  useEffect(() => {
    document.documentElement.lang = language;
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lenis = reducedMotion ? null : new Lenis({
      autoRaf: true,
      duration: 1.25,
      smoothWheel: true,
      anchors: true,
      syncTouch: false,
    });
    const animated: Animation[] = [];
    const clamp = (value: number) => Math.max(0, Math.min(1, value));
    const header = document.querySelector<HTMLElement>(".header");
    const burger = document.querySelector<HTMLButtonElement>(".burger");
    const intro = document.querySelector<HTMLElement>(".intro");
    const listeners: (() => void)[] = [];
    function listen(target: EventTarget | null, event: string, handler: EventListener) {
      target?.addEventListener(event, handler);
      listeners.push(() => target?.removeEventListener(event, handler));
    }
    function closeMenu() {
      header?.classList.remove("is-open");
      burger?.setAttribute("aria-expanded", "false");
      document.body.classList.remove("is-locked");
      lenis?.start();
    }
    listen(burger, "click", () => {
      const open = header?.classList.toggle("is-open") ?? false;
      burger?.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("is-locked", open);
      if (open) lenis?.stop(); else lenis?.start();
    });
    listen(document, "keydown", event => {
      if ((event as KeyboardEvent).key === "Escape") closeMenu();
    });
    listen(document, "click", event => {
      const target = event.target as Element;
      if (header?.classList.contains("is-open") && !header.contains(target)) closeMenu();
      if (header?.classList.contains("is-open") && target.closest("nav a")) closeMenu();
    });
    let introTimer: ReturnType<typeof setTimeout> | undefined;
    if (intro && !reducedMotion && !intro.hasAttribute("data-react-intro")) {
      intro.classList.add("local-intro");
      introTimer = setTimeout(() => intro.classList.remove("local-intro"), 2100);
      listen(intro.querySelector(".intro__skip"), "click", () => intro.classList.remove("local-intro"));
    }
    document.querySelectorAll<HTMLElement>(".scrollcue").forEach(cue => {
      cue.setAttribute("role", "button");
      cue.setAttribute("tabindex", "0");
      cue.removeAttribute("aria-hidden");
      const explore = () => {
        const section = cue.closest("section");
        const next = section?.nextElementSibling || section?.parentElement?.nextElementSibling;
        if (next instanceof HTMLElement && lenis) lenis.scrollTo(next, { duration: 1.6 });
        else next?.scrollIntoView({ behavior: "instant" });
      };
      listen(cue, "click", explore);
      listen(cue, "keydown", event => {
        if (["Enter", " "].includes((event as KeyboardEvent).key)) { event.preventDefault(); explore(); }
      });
    });

    const getPillOffset = (el: HTMLElement, e: MouseEvent): [string, string] => {
      const rect = el.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2 || 1);
      const dy = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2 || 1);
      if (Math.abs(dx) > Math.abs(dy)) {
        return dx < 0 ? ["-101%", "0%"] : ["101%", "0%"];
      }
      return dy < 0 ? ["0%", "-101%"] : ["0%", "101%"];
    };

    document.querySelectorAll<HTMLElement>(".pill").forEach((pill) => {
      listen(pill, "mouseenter", (raw) => {
        const e = raw as MouseEvent;
        const [tx, ty] = getPillOffset(pill, e);
        pill.classList.add("is-no-transition");
        pill.style.setProperty("--pill-tx", tx);
        pill.style.setProperty("--pill-ty", ty);
        void pill.offsetWidth;
        pill.classList.remove("is-no-transition");
        pill.classList.add("is-hovered");
      });
      listen(pill, "mouseleave", (raw) => {
        const e = raw as MouseEvent;
        const [tx, ty] = getPillOffset(pill, e);
        pill.style.setProperty("--pill-tx", tx);
        pill.style.setProperty("--pill-ty", ty);
        pill.classList.remove("is-hovered");
      });
    });

    const filters = document.querySelectorAll<HTMLButtonElement>("[data-filter]");
    const cards = document.querySelectorAll<HTMLElement>(".mosaic .card");
    function filter(category: string, updateUrl = false) {
      const valid = [...filters].some(button => button.dataset.filter === category) ? category : "all";
      filters.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.filter === valid)));
      cards.forEach(card => { card.hidden = valid !== "all" && !card.dataset.cats?.split(/[ ,]+/).includes(valid); });
      if (updateUrl) {
        const url = new URL(location.href);
        if (valid === "all") url.searchParams.delete("cat"); else url.searchParams.set("cat", valid);
        history.pushState({}, "", url);
      }
    }
    filters.forEach(button => listen(button, "click", () => filter(button.dataset.filter || "all", true)));
    if (filters.length) filter(new URLSearchParams(location.search).get("cat") || "all");
    listen(window, "popstate", () => filter(new URLSearchParams(location.search).get("cat") || "all"));

    const skillImages = document.querySelectorAll<HTMLElement>(".wedo__img");
    const skills = document.querySelectorAll<HTMLAnchorElement>(".wedo__items a");
    const hasLegacyHotel = [...skillImages].some(img => img.dataset.cat === "hotel");
    if (hasLegacyHotel) {
      const showSkill = (category: string) => skillImages.forEach(img => { img.style.opacity = img.dataset.cat === category ? "1" : "0"; });
      showSkill("hotel");
      skills.forEach(link => {
        listen(link, "mouseenter", () => showSkill(link.dataset.cat || "hotel"));
        listen(link, "focus", () => showSkill(link.dataset.cat || "hotel"));
      });
    }

    const featured = document.querySelector<HTMLElement>(".featured");
    const stage = featured?.querySelector<HTMLElement>(".featured__stage");
    const slides = [...document.querySelectorAll<HTMLElement>(".fslide")];
    const featuredIntro = featured?.querySelector<HTMLElement>(".featured__intro");
    if (featured && !reducedMotion) featured.classList.add("local-pinned");

    const wedo = document.querySelector<HTMLElement>("section.wedo");
    const wedoStage = wedo?.querySelector<HTMLElement>(".wedo__stage--arqo");
    const wedoWord1 = wedoStage?.querySelector<HTMLElement>(".wedo__word--1");
    const wedoWord2 = wedoStage?.querySelector<HTMLElement>(".wedo__word--2");
    const wedoItemsWrap = wedoStage?.querySelector<HTMLElement>(".wedo__items");
    const wedoItems = wedoItemsWrap ? [...wedoItemsWrap.querySelectorAll<HTMLElement>(".wedo__item")] : [];
    const wedoLinks = wedoItemsWrap ? [...wedoItemsWrap.querySelectorAll<HTMLAnchorElement>("a[data-cat]")] : [];
    const wedoImages = wedoStage ? [...wedoStage.querySelectorAll<HTMLElement>(".wedo__img")] : [];
    const wedoDescButtons = wedoStage ? [...wedoStage.querySelectorAll<HTMLElement>(".wedo__desc")] : [];
    const wedoDescs = wedoStage?.querySelector<HTMLElement>(".wedo__descriptions");
    const wedoOrder = ["rent", "family", "work"];
    let hoveredUse: string | null = null;
    let lastShownUse: string | null = null;
    let lastPointerMove = 0;
    const applyWedoActive = (cat: string | null) => {
      if (cat === lastShownUse) return;
      lastShownUse = cat;
      wedoImages.forEach(img => img.classList.toggle("is-shown", cat !== null && img.dataset.cat === cat));
      wedoLinks.forEach(link => link.classList.toggle("is-active", cat !== null && link.dataset.cat === cat));
      wedoDescButtons.forEach((btn, idx) => btn.classList.toggle("is-active", cat !== null && wedoOrder[idx] === cat));
      wedoItemsWrap?.classList.toggle("has-active", cat !== null);
      wedoStage?.style.setProperty("--wedo-boost", cat !== null ? "0.38" : "0");
    };
    if (wedoStage) {
      listen(wedoStage, "pointermove", () => { lastPointerMove = performance.now(); });
    }
    const handleHover = (cat: string | null) => {
      // Ignore synthetic mouseenter triggered when scrolling slides an item under a stationary cursor
      if (performance.now() - lastPointerMove > 250) return;
      hoveredUse = cat;
      applyWedoActive(cat);
    };
    wedoLinks.forEach((link) => {
      const cat = link.dataset.cat || null;
      listen(link, "mouseenter", () => handleHover(cat));
      listen(link, "focus", () => { hoveredUse = cat; applyWedoActive(cat); });
    });
    wedoDescButtons.forEach((btn, idx) => {
      const cat = wedoOrder[idx] || null;
      listen(btn, "mouseenter", () => handleHover(cat));
      listen(btn, "focus", () => { hoveredUse = cat; applyWedoActive(cat); });
    });
    if (wedoStage) {
      listen(wedoStage, "mouseleave", () => {
        hoveredUse = null;
        if (!frame) frame = requestAnimationFrame(update);
      });
    }
    const manifestoPortrait = document.querySelector<HTMLElement>(".manifesto__portrait");
    const figuresList = document.querySelector<HTMLElement>(".figures--compact .figures__list");

    let wedoStart1 = 190;
    let wedoStart2 = -190;
    let wedoStartY = 0;
    const measureWedo = () => {
      if (!wedo || !wedoStage || !wedoWord1 || !wedoWord2 || reducedMotion || innerWidth < 768) {
        wedo?.classList.remove("wedo-pinned");
        if (wedoWord1) wedoWord1.style.transform = "";
        if (wedoWord2) wedoWord2.style.transform = "";
        if (wedoItemsWrap) { wedoItemsWrap.style.transform = ""; wedoItemsWrap.style.opacity = ""; }
        wedoItems.forEach(item => { item.style.transform = ""; });
        if (wedoDescs) { wedoDescs.style.transform = ""; wedoDescs.style.opacity = ""; }
        return;
      }
      wedo.classList.add("wedo-pinned");
      // Temporarily reset transforms to measure exact resting boxes of ONE and BACKYARD
      wedoWord1.style.transform = "translate3d(0,0,0)";
      wedoWord2.style.transform = "translate3d(0,0,0)";
      const sr = wedoStage.getBoundingClientRect();
      const r1 = wedoWord1.getBoundingClientRect();
      const r2 = wedoWord2.getBoundingClientRect();
      const wordSpace = Math.max(20, Math.min(48, innerWidth * 0.024));
      const totalWidth = r1.width + wordSpace + r2.width;
      const stageCenterX = sr.left + sr.width / 2;
      const stageCenterY = sr.top + sr.height / 2;
      const groupLeft = stageCenterX - totalWidth / 2;
      wedoStart1 = groupLeft - r1.left;
      wedoStart2 = groupLeft + r1.width + wordSpace - r2.left;
      wedoStartY = stageCenterY - (r1.top + r1.height / 2);
    };

    const resize = () => {
      if (featured && !reducedMotion) featured.style.height = `${slides.length * innerHeight + (featuredIntro?.offsetHeight || 0)}px`;
      measureWedo();
    };
    resize();
    listen(window, "resize", resize);
    let fontsCancelled = false;
    document.fonts?.ready.then(() => {
      if (!fontsCancelled) { measureWedo(); update(); }
    });
    const parallax = [...document.querySelectorAll<HTMLElement>("[data-parallax], .hero__media")].map(container => ({
      container, image: container.querySelector<HTMLElement>("img"),
    }));
    const wordGroups = [...document.querySelectorAll<HTMLElement>("[data-words], .amanifesto__big")];
    const manifestoRows = [...document.querySelectorAll<HTMLElement>(".manifesto__big .row")];
    const themeSections = [...document.querySelectorAll<HTMLElement>("[data-theme]")];
    const easeOut = (t: number) => 1 - Math.pow(1 - clamp(t), 3);
    let frame = 0;
    let lastScrollY = scrollY;
    let navHidden = false;
    const update = () => {
      const y = scrollY;
      header?.classList.toggle("is-scrolled", y > 60);
      if (header?.classList.contains("is-open") || y <= 100) {
        navHidden = false;
        lastScrollY = y;
      } else {
        const delta = y - lastScrollY;
        // Hysteresis threshold prevents Lenis sub-pixel jitter/lag
        if (delta > 12) {
          navHidden = true;
          lastScrollY = y;
        } else if (delta < -12) {
          navHidden = false;
          lastScrollY = y;
        }
      }
      header?.classList.toggle("is-hidden", navHidden);

      // Capezzone .featured pinned clip-path wipe + scale settle + covered-slide depth shift
      if (featured && stage && !reducedMotion) {
        const elapsed = Math.max(0, -featured.getBoundingClientRect().top - (featuredIntro?.offsetHeight || 0));
        const position = elapsed / innerHeight;
        const active = Math.min(slides.length - 1, Math.floor(position + .35));
        slides.forEach((slide, index) => {
          const reveal = index === 0 ? 1 : clamp((position - index + .65) / .65);
          const nextReveal = index < slides.length - 1 ? clamp((position - (index + 1) + .65) / .65) : 0;
          slide.style.zIndex = String(index + 1);
          slide.style.clipPath = `inset(${(1 - reveal) * 100}% 0 0 0)`;
          const media = slide.querySelector<HTMLElement>(".fslide__media");
          if (media) {
            const entryScale = index === 0 ? 1.04 - nextReveal * 0.04 : 1.22 - reveal * 0.22;
            const depthShift = -14 * nextReveal;
            media.style.transform = `translate3d(0, ${depthShift.toFixed(2)}%, 0) scale(${entryScale.toFixed(4)})`;
          }
          slide.setAttribute("aria-hidden", String(index !== active));
          slide.inert = index !== active;
          const content = slide.querySelector<HTMLElement>(".fslide__content");
          if (content) {
            content.style.opacity = index === active ? "1" : "0";
            content.style.transform = `translate3d(0, ${(1 - reveal) * 52}px, 0)`;
          }
        });
        const counter = featured.querySelector("[data-current]");
        if (counter) counter.textContent = String(active + 1).padStart(2, "0");
        const progress = featured.querySelector<HTMLElement>(".featured__bar i");
        if (progress) progress.style.transform = `scaleX(${clamp((position + 1) / slides.length)})`;
      }

      // Capezzone .wedo ("ONE BACKYARD") pinned split-word reveal
      if (wedo && wedoStage && wedoWord1 && wedoWord2 && !reducedMotion && innerWidth >= 768) {
        const rect = wedo.getBoundingClientRect();
        const travel = Math.max(1, wedo.offsetHeight - innerHeight);
        const p = clamp(-rect.top / travel);

        // Words start dead-center together (p=0, --o: 1) and scrub smoothly outward (p=0..0.32, --o: 0.32)
        const splitP = easeOut(p / 0.32);
        const factor = 1 - splitP;
        const yOff = wedoStartY * factor;
        wedoWord1.style.transform = `translate3d(${(wedoStart1 * factor).toFixed(2)}px, ${yOff.toFixed(2)}px, 0)`;
        wedoWord2.style.transform = `translate3d(${(wedoStart2 * factor).toFixed(2)}px, ${yOff.toFixed(2)}px, 0)`;
        wedoStage.style.setProperty("--o", (1 - splitP * 0.68).toFixed(4));

        // Center stacked items rise & stagger into place (p=0.08..0.34)
        if (wedoItemsWrap) {
          const itemsP = easeOut((p - 0.08) / 0.26);
          wedoItemsWrap.style.opacity = clamp((p - 0.06) / 0.16).toFixed(3);
          wedoItemsWrap.style.transform = `translate3d(0, ${((1 - itemsP) * 58).toFixed(2)}%, 0)`;
          wedoItemsWrap.style.pointerEvents = p > 0.22 ? "auto" : "none";
          wedoItems.forEach((item, idx) => {
            const stagger = idx === 0 ? 0 : idx === 1 ? 0.28 : 0.62;
            const itemP = easeOut((p - (0.08 + idx * 0.04)) / 0.24);
            item.style.transform = `translate3d(0, ${((1 - itemP) * stagger * 100).toFixed(2)}%, 0)`;
          });
        }

        // Bottom 3 descriptions ease up cleanly (p=0.18..0.36)
        if (wedoDescs) {
          const descP = easeOut((p - 0.18) / 0.18);
          wedoDescs.style.opacity = descP.toFixed(3);
          wedoDescs.style.transform = `translate3d(0, ${((1 - descP) * 28).toFixed(2)}px, 0)`;
          wedoDescs.style.pointerEvents = p > 0.28 ? "auto" : "none";
        }

        // Automatically cycle through the 3 images on scroll without requiring hover!
        if (!hoveredUse) {
          let scrollCat: string | null = null;
          if (p >= 0.30 && p < 0.54) scrollCat = "rent";
          else if (p >= 0.54 && p < 0.77) scrollCat = "family";
          else if (p >= 0.77) scrollCat = "work";
          applyWedoActive(scrollCat);
        }
      }

      if (!reducedMotion) {
        // Capezzone scrubbed portrait clip-path + zoom settle
        if (manifestoPortrait) {
          const pr = manifestoPortrait.getBoundingClientRect();
          const revealP = easeOut((innerHeight * 0.96 - pr.top) / (innerHeight * 0.72));
          manifestoPortrait.style.clipPath = `inset(0% 0% ${((1 - revealP) * 100).toFixed(2)}% 0%)`;
          const pImg = manifestoPortrait.querySelector<HTMLElement>("img");
          if (pImg) {
            const pScroll = clamp((innerHeight - pr.top) / (innerHeight + pr.height));
            const zoom = 1.22 - revealP * 0.175;
            pImg.style.transform = `translate3d(0, ${((pScroll - .5) * 14).toFixed(2)}%, 0) scale(${zoom.toFixed(4)})`;
          }
        }

        // Scroll-linked hairline grow on trust figures
        if (figuresList) {
          const fr = figuresList.getBoundingClientRect();
          const fp = easeOut((innerHeight * 0.95 - fr.top) / (innerHeight * 0.45));
          figuresList.style.setProperty("--rule-scale", fp.toFixed(3));
        }

        parallax.forEach(({ container, image }) => {
          if (container === manifestoPortrait) return;
          const rect = container.getBoundingClientRect();
          if (!image || rect.bottom < 0 || rect.top > innerHeight) return;
          if (container.dataset.parallax === "desktop" && innerWidth < 901) return;
          const progress = clamp((innerHeight - rect.top) / (innerHeight + rect.height));
          image.style.transform = `translate3d(0,${((progress - .5) * 14).toFixed(2)}%,0) scale(1.045)`;
        });
        wordGroups.forEach(group => {
          const rect = group.getBoundingClientRect();
          const words = group.querySelectorAll<HTMLElement>(".w");
          const progress = clamp((innerHeight * .85 - rect.top) / (rect.height + innerHeight * .25));
          words.forEach((word, index) => { word.style.opacity = String(.16 + .84 * clamp(progress * (words.length + 8) - index)); });
        });
        manifestoRows.forEach((row, index) => {
          const rect = row.getBoundingClientRect();
          const progress = clamp((innerHeight - rect.top) / (innerHeight + rect.height));
          const shift = (progress - .5) * (index ? 6 : -6);
          row.style.transform = `translate3d(${shift.toFixed(2)}%,0,0)`;
        });
      }
      const themed = themeSections.some(section => {
        const rect = section.getBoundingClientRect();
        return section.dataset.theme === "dark" && rect.top < innerHeight * .65 && rect.bottom > innerHeight * .35;
      });
      document.body.classList.toggle("theme-dark", themed);
      frame = 0;
    };
    listen(window, "scroll", () => {
      hoveredUse = null;
      if (!frame) frame = requestAnimationFrame(update);
    });
    update();

    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        if (!reducedMotion) {
          const element = entry.target as HTMLElement;
          element.classList.remove("reveal-pending");
          const image = element.hasAttribute("data-reveal");
          animated.push(element.animate(image ? [
            { clipPath: "inset(14% 0 14% 0)", opacity: .25, transform: "translateY(35px)" },
            { clipPath: "inset(0 0 0 0)", opacity: 1, transform: "translateY(0)" },
          ] : [{ opacity: 0, transform: "translateY(30px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: image ? 1500 : 1000, easing: "cubic-bezier(.16,1,.3,1)", fill: "both" }));
        }
        observer.unobserve(entry.target);
      }
    }), { threshold: .12 });
    document.querySelectorAll("[data-fade], [data-reveal]").forEach(el => {
      if (el === manifestoPortrait) return;
      if (!reducedMotion && el.getBoundingClientRect().top > innerHeight) el.classList.add("reveal-pending");
      observer.observe(el);
    });

    // Masked [data-lines] slide-up reveals on Quote, Featured intro, Contact mega title
    const lineObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      if (!reducedMotion) {
        const spans = entry.target.querySelectorAll<HTMLElement>(".line > span");
        spans.forEach((span, idx) => {
          animated.push(span.animate(
            [{ transform: "translateY(112%)" }, { transform: "translateY(0)" }],
            { duration: 1150, delay: idx * 120, easing: "cubic-bezier(.16,1,.3,1)", fill: "both" }
          ));
        });
      }
      lineObserver.unobserve(entry.target);
    }), { threshold: .2 });
    document.querySelectorAll("[data-lines]").forEach(el => lineObserver.observe(el));
    if (!reducedMotion) {
      const hasPreloader = Boolean(intro?.hasAttribute("data-react-intro") || intro?.classList.contains("local-intro"));
      document.querySelectorAll<HTMLElement>(".hero__title .line > span, .phero__title .line > span").forEach((line, index) => {
        animated.push(line.animate([{ transform: "translateY(115%)" }, { transform: "translateY(0)" }], {
          duration: 1500, delay: (hasPreloader ? 2150 : 100) + index * 140,
          easing: "cubic-bezier(.16,1,.3,1)", fill: "both",
        }));
      });
    }

    const counters = [...document.querySelectorAll<HTMLElement>("[data-odometer]")].map(element => {
      const original = element.textContent?.trim() || "0";
      const digits = original.replace(/\D/g, "");
      const separator = original.match(/[\s,.'’]/)?.[0];
      const format = (value: number) => {
        const text = String(value).padStart(digits.startsWith("0") ? digits.length : 1, "0");
        return separator ? text.replace(/\B(?=(\d{3})+(?!\d))/g, separator) : text;
      };
      return { element, original, target: Number(digits), format, frame: 0 };
    });
    const counterObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const counter = counters.find(item => item.element === entry.target);
        if (!counter) return;
        counterObserver.unobserve(counter.element);
        const start = performance.now();
        const tick = (now: number) => {
          const progress = clamp((now - start) / 1400);
          const eased = 1 - Math.pow(1 - progress, 3);
          counter.element.textContent = progress === 1 ? counter.original : counter.format(Math.round(counter.target * eased));
          if (progress < 1) counter.frame = requestAnimationFrame(tick);
        };
        counter.frame = requestAnimationFrame(tick);
      });
    }, { threshold: .5, rootMargin: "0px 0px -8% 0px" });
    if (!reducedMotion) counters.forEach(counter => {
      // Keep a stable accessible value while the visible digits count up.
      counter.element.setAttribute("aria-label", counter.original);
      counter.element.textContent = counter.format(0);
      counterObserver.observe(counter.element);
    });

    const form = document.querySelector<HTMLFormElement>(".cform");
    if (form) {
      form.noValidate = false;
      const submit = form.querySelector("button[type=submit] span");
      if (submit) submit.textContent = language === "fr" ? "Préparer l’e-mail" : "Prepare email";
      const note = document.createElement("p");
      note.className = "local-form-note";
      note.textContent = language === "fr" ? "Ouvre votre application de messagerie avec votre demande. Aucun message n’est envoyé automatiquement." : "Opens your email app with your enquiry. No message is sent automatically.";
      form.append(note);
      listeners.push(() => note.remove());
      listen(form, "submit", event => {
        event.preventDefault();
        if (!form.reportValidity()) return;
        const data = new FormData(form);
        const fullName = `${data.get("your-name")} ${data.get("your-surname")}`;
        const message = `${data.get("your-message")}\n\n${fullName}\n${data.get("your-email")}\n${data.get("your-phone") || ""}`;
        location.href = `mailto:hello@arqo.com.au?subject=${encodeURIComponent("Site review — " + fullName)}&body=${encodeURIComponent(message)}`;
        const status = form.querySelector(".cform__status");
        if (status) { status.setAttribute("role", "status"); status.textContent = language === "fr" ? "Votre brouillon est prêt dans votre application de messagerie." : "Your enquiry is ready to send in your email app."; }
      });
    }
    return () => {
      fontsCancelled = true;
      listeners.forEach(remove => remove());
      clearTimeout(introTimer);
      cancelAnimationFrame(frame);
      observer.disconnect();
      lineObserver.disconnect();
      counterObserver.disconnect();
      counters.forEach(counter => {
        cancelAnimationFrame(counter.frame);
        counter.element.textContent = counter.original;
        counter.element.removeAttribute("aria-label");
      });
      lenis?.destroy();
      animated.forEach(animation => animation.cancel());
      document.querySelectorAll(".reveal-pending").forEach(el => el.classList.remove("reveal-pending"));
      document.body.classList.remove("is-locked", "theme-dark");
    };
  }, [language, route]);
  return null;
}
