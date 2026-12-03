import Link from "next/link";
import { HOME_DECO_1, HOME_DECO_2 } from "@/lib/raw-svg";

// Server Component: the hero has no interactivity, so none of it is sent as
// client JavaScript. Styles are in src/app/home.css (.route-home .hero ...).

// inline raw SVG without adding a layout box (so absolute children resolve to the section)
const RawC = ({ html }) => (
  <span style={{ display: "contents" }} dangerouslySetInnerHTML={{ __html: html }} />
);

const DRIFT = [
  { left: "6%", dur: "15s", delay: "0s", ch: "+" },
  { left: "22%", dur: "19s", delay: "4s", ch: "{ }" },
  { left: "47%", dur: "13s", delay: "2s", ch: "+" },
  { left: "68%", dur: "21s", delay: "7s", ch: "</>" },
  { left: "88%", dur: "16s", delay: "1s", ch: "+" },
  { left: "35%", dur: "24s", delay: "9s", ch: "▢" },
];

export default function HomeHero() {
  return (
    <section className="hero">
      <RawC html={HOME_DECO_1} />
      <RawC html={HOME_DECO_2} />
      {DRIFT.map((d, i) => (
        <span
          key={i}
          className="drift"
          style={{ left: d.left, animationDuration: d.dur, animationDelay: d.delay }}
        >
          {d.ch}
        </span>
      ))}

      <div className="wrap hero-inner">
        <span className="eyebrow mono">Custom software · AI solutions</span>
        {/* The {" "} spaces keep the words apart when the lines run inline
            (two-line layout from 1024px) and in the text read by search
            engines and screen readers; they don't change the wording. */}
        <h1>
          <span className="ln">
            <span>Software built</span>
          </span>{" "}
          <span className="ln">
            <span>
              to <span className="accent">your</span> exact
            </span>
          </span>{" "}
          <span className="ln">
            <span>blueprint.</span>
          </span>
        </h1>
        <p>
          Off-the-shelf tools force your business to bend. We design, engineer,
          and ship custom software and AI systems that fit the way you actually
          work.
        </p>
        <div className="hero-cta">
          <a href="#contact" className="btn btn-solid">
            Book a discovery call <span className="arr">→</span>
          </a>
          <Link href="/services" className="btn btn-line">
            See what we build
          </Link>
        </div>
      </div>
    </section>
  );
}
