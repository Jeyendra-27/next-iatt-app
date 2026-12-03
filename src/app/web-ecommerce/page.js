"use client";

import Link from "next/link";
import Image from "next/image";
import useRouteClass from "@/hooks/useRouteClass";
import GridCanvas from "@/components/GridCanvas";
import "./web-ecommerce.css";

const INK = [13, 27, 51];
const BLUE = [39, 66, 245];

// List your screenshots here — one entry per image.
// Put the files in /public/images/ and reference them with a leading slash.
const CARDS = [
  { src: "/images/clinic.png", name: "Clinic", w: 3456, h: 1926 },
  { src: "/images/century tool.png", name: "Century Tool", w: 3456, h: 1979 },
  { src: "/images/GCW.png", name: "GCW", w: 3456, h: 1989 },
  { src: "/images/kingmakers.png", name: "Kingmakers IAS Academy", w: 3456, h: 1987 },
  { src: "/images/neotouch.png", name: "Neotouch", w: 3456, h: 1990 },
  { src: "/images/serenity wellness.png", name: "Serenity Wellness", w: 3456, h: 1985 },
];

// `copy` marks the second, duplicated set in the loop: hidden from screen
// readers so each site is announced once.
function Card({ card, copy }) {
  return (
    <div className="site" aria-hidden={copy || undefined}>
      <div className="site-bar">
        <i />
        <i />
        <i />
        <span className="url" />
      </div>
      <div className="site-body">
        <Image
          className="site-img"
          src={card.src}
          alt={`${card.name} website screenshot`}
          width={card.w}
          height={card.h}
          sizes="(max-width: 640px) 260px, 360px"
          loading={copy ? "lazy" : "eager"}
        />
      </div>
    </div>
  );
}

export default function WebEcommercePage() {
  useRouteClass("web-ecommerce");

  // duplicated set for a seamless loop (matches the original)
  const loop = [...CARDS, ...CARDS];

  return (
    <div className="route-web-ecommerce">
      <main id="main" tabIndex={-1}>
      <div id="gridbg" />
      <GridCanvas
        gap={48}
        radius={190}
        spotlight={{ color: BLUE, alpha: 0.06 }}
        link={{ color: BLUE, mult: 0.55 }}
        coldCross={{ color: INK, base: 0.12, range: 0.55 }}
        hotCross={{ color: BLUE, base: 0.35, range: 0.65 }}
        crosshair={{ color: INK, alpha: 0.4 }}
        center={{ color: BLUE, alpha: 0.95 }}
      />

      <div id="page">
        <div className="head">
          <span className="eyebrow mono">Websites &amp; E-commerce</span>
          <h1>
            Sites that look the part — <em>and sell.</em>
          </h1>
          <p>
            From brochure sites to full online stores, we design and build fast,
            responsive websites and e-commerce experiences — pixel-perfect,
            SEO-ready, and easy for your team to run without a developer on call.
          </p>
        </div>

        {/* centered moving screenshots (left → right) */}
        <div className="row">
          <div className="track right" id="rowMid">
            {loop.map((card, i) => (
              <Card key={i} card={card} copy={i >= CARDS.length} />
            ))}
          </div>
        </div>

        <div className="foot">
          <div className="chips">
            <span className="chip">Corporate websites</span>
            <span className="chip">Online stores</span>
            <span className="chip">Headless CMS</span>
            <span className="chip">Payments &amp; checkout</span>
            <span className="chip">SEO &amp; performance</span>
          </div>
          <Link href="/#contact" className="cta">
            Start your website <span className="arr">→</span>
          </Link>
          <p className="more">
            Need a site like these?{" "}
            <Link href="/services/cms-website-development">See CMS &amp; website development</Link>
          </p>
        </div>
      </div>
      </main>
    </div>
  );
}