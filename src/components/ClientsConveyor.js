"use client";

import { useEffect, useRef } from "react";

// Client logos — place these files in /public/images/Clients/ (exact names).
// [file, client name used for the alt text]
const CLIENTS = [
  ["apex-logo.jpg", "Apex"],
  ["Balckswan2.png", "Blackswan"],
  ["donbasco.png", "Don Bosco"],
  ["e-royal.png", "E-Royal"],
  ["Kingmakers-IAS-Academy-logo.webp", "Kingmakers IAS Academy"],
  ["sais.png", "SAIS"],
  ["Sanleva.png", "Sanleva"],
  ["neopulse.avif", "NeoPulse"],
  ["Lom.avif", "Lom"],
  ["TNQTech.png", "TNQ Tech"],
  ["Vesa.png", "Vesa"],
  ["logo (1).png", "Neotouch"],
  ["envisage-logo.jpg", "Envisage"],
  ["rapidbox.png", "Rapidbox"],
  ["mindmax.png", "Mindmax"],
];

const LOGO_W = 240;
const LOGO_H = 150;
const SPAN = 2.5; // path length = 1.6 * viewport -> ~5 of 13 visible at once

/**
 * Vertical curved logo conveyor (top -> bottom, bows out to the right,
 * pauses on hover). Direct port of the original rAF positioning loop.
 */
export default function ClientsConveyor() {
  const carouselRef = useRef(null);
  const stageRef = useRef(null);
  const nodeRefs = useRef([]);

  useEffect(() => {
    const carousel = carouselRef.current;
    const nodes = nodeRefs.current.filter(Boolean);
    if (!carousel || nodes.length === 0) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const n = nodes.length;
    let H = carousel.clientHeight;
    let W = carousel.clientWidth;
    const onResize = () => {
      H = carousel.clientHeight;
      W = carousel.clientWidth;
    };
    addEventListener("resize", onResize);

    let t = 0;
    let paused = false;
    let last = performance.now();
    let raf = null;
    const onEnter = () => (paused = true);
    const onLeave = () => (paused = false);
    carousel.addEventListener("mouseenter", onEnter);
    carousel.addEventListener("mouseleave", onLeave);

    function place(el, p) {
      const y = (-0.3 + p * SPAN) * H;
      const vy = y / H;
      const x = W / 2 - LOGO_W / 2; // centered — straight vertical line (no curve)
      let op = 1;
      if (vy < 0.16) op = Math.max(0, vy / 0.16);
      else if (vy > 0.84) op = Math.max(0, (1 - vy) / 0.16);
      el.style.transform = `translate(${x}px, ${y - LOGO_H / 2}px)`; // no scale
      el.style.opacity = op;
      el.style.zIndex = "1";
    }

    function frame(now) {
      const dt = (now - last) / 1000;
      last = now;
      if (!paused) t = (t + dt * 0.045) % 1;
      nodes.forEach((el, i) => place(el, (t + i / n) % 1));
      raf = requestAnimationFrame(frame);
    }

    if (reduce) {
      nodes.forEach((el, i) => place(el, i / n));
    } else {
      raf = requestAnimationFrame(frame);
    }

    return () => {
      if (raf) cancelAnimationFrame(raf);
      removeEventListener("resize", onResize);
      carousel.removeEventListener("mouseenter", onEnter);
      carousel.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div className="carousel" ref={carouselRef}>
      <div className="cstage" id="cstage" ref={stageRef}>
        {CLIENTS.map(([file, name], i) => (
          <div
            className="clogo"
            key={file}
            ref={(el) => (nodeRefs.current[i] = el)}
          >
            <img src={`/images/Clients/${file}`} alt={`${name} logo`} loading="lazy" />
          </div>
        ))}
      </div>
    </div>
  );
}
