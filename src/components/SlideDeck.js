"use client";

import { useCallback, useEffect, useMemo, useRef } from "react";
import { useRouter } from "next/navigation";
import GridCanvas from "@/components/GridCanvas";
import useSlideDeck from "@/hooks/useSlideDeck";
import { optimiseSlideImages } from "@/lib/slide-images";

// Devicon v2.15.1 (MIT), self-hosted in public/icons/devicon/.
const DEVICON = "/icons/devicon/";

/**
 * Generic full-screen slide deck used by /services, /solutions and
 * /ai-solutions. The slide bodies are the original markup (rendered as-is);
 * navigation, palette switching, dots, counter and the data-tech chip builder
 * are handled in React.
 */
export default function SlideDeck({
  slides,
  deckOptions = {},
  grid,
  drift = [],
  aura = false,
  techMap = null,
  dotAria = "Go to slide",
  hintLabel = "Scroll to explore",
}) {
  const palettes = slides.map((s) => ({ bg: s.bg, fg: s.fg, ac: s.ac }));
  const N = slides.length;
  const { current, go, paletteRef, slideRefs } = useSlideDeck(palettes, deckOptions);
  const stageRef = useRef(null);
  const router = useRouter();

  // Slide bodies are plain HTML, so their internal links are <a>, not <Link>.
  // Send plain left-clicks on them through the router (no full page reload).
  const onStageClick = (e) => {
    const a = e.target.closest?.('a[href^="/"]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target) return;
    e.preventDefault();
    router.push(a.getAttribute("href"));
  };

  // resolve a palette slot ('fg' | 'ac') to a per-frame colour function.
  // The getters are only called by GridCanvas's animation loop, never in render.
  const col = useCallback((src) => () => paletteRef.current[src], [paletteRef]);
  const gridColors = {
    gap: grid.gap,
    radius: grid.radius,
    spotlight: { color: col(grid.spotlight.src), alpha: grid.spotlight.alpha },
    link: { color: col(grid.link.src), mult: grid.link.mult },
    coldCross: { color: col(grid.coldCross.src), base: grid.coldCross.base, range: grid.coldCross.range },
    hotCross: { color: col(grid.hotCross.src), base: grid.hotCross.base, range: grid.hotCross.range },
    crosshair: { color: col(grid.crosshair.src), alpha: grid.crosshair.alpha },
    center: { color: col(grid.center.src), alpha: grid.center.alpha },
  };

  // Port of the original tech-chip builder: fill every .chips[data-tech].
  useEffect(() => {
    if (!techMap || !stageRef.current) return;
    stageRef.current.querySelectorAll(".chips[data-tech]").forEach((box) => {
      if (box.dataset.built) return; // idempotent
      box.dataset.built = "1";
      box.dataset.tech.split(",").forEach((name) => {
        const c = document.createElement("span");
        c.className = "tchip";
        if (techMap[name]) {
          const img = document.createElement("img");
          img.src = DEVICON + techMap[name];
          img.alt = "";
          img.loading = "lazy";
          img.onerror = () => img.remove();
          c.appendChild(img);
        }
        c.append(name);
        box.appendChild(c);
      });
    });
  }, [techMap]);

  const active = current < 0 ? 0 : current;
  const pad = (x) => String(x).padStart(2, "0");

  // Slide 0 is rendered already active (plus "intro", which replays its
  // entrance as a slide-only CSS animation) so its text is visible in the
  // server HTML and counts for LCP without waiting for JavaScript.
  // Build the slide sections ONCE. Because `slides` is stable, this memo returns
  // the same element references on every render, so React bails out of
  // reconciling the sections when the dots/counter update — leaving the
  // imperative classList toggles (in useSlideDeck) as their sole controller.
  // That's what makes the entrance transition fire on every slide change.
  const sections = useMemo(
    () =>
      slides.map((s, i) => (
        <section
          key={i}
          ref={(el) => (slideRefs.current[i] = el)}
          className={["slide", s.extra, i === 0 && "active intro"].filter(Boolean).join(" ")}
          dangerouslySetInnerHTML={{ __html: optimiseSlideImages(s.html, { eager: i === 0 }) }}
        />
      )),
    [slides, slideRefs]
  );

  return (
    <>
      <div id="gridbg" />
      {aura && <div id="aura" />}
      <GridCanvas {...gridColors} />

      {drift.map((d, i) => (
        <span
          key={i}
          className="drift"
          style={{
            left: d.left,
            animationDuration: d.dur,
            ...(d.delay ? { animationDelay: d.delay } : {}),
          }}
        >
          {d.ch}
        </span>
      ))}

      <div id="stage" ref={stageRef} onClick={onStageClick}>
        {sections}
      </div>

      <div id="hud">
        {/*<div id="counter">
          <b>{pad(active + 1)}</b> / {pad(N)}
        </div>*/}
        <div id="dots">
          {slides.map((_, i) => (
            <button
              key={i}
              className={i === active ? "dot on" : "dot"}
              aria-label={`${dotAria} ${i + 1}`}
              onClick={() => go(i)}
            />
          ))}
        </div>
        <div id="hint">
          <div className="wheel" />
          <span>{hintLabel}</span>
        </div>
      </div>
    </>
  );
}
