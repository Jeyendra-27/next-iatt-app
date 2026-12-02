"use client"; // Error boundaries must be Client Components

import { useEffect } from "react";
import Link from "next/link";
import "./status-pages.css";

// Shown if a page crashes while rendering. The navbar (root layout) stays.
export default function Error({ error, retry, reset }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  const tryAgain = () => (retry ?? reset)?.();

  return (
    <div className="status-page">
      <main id="main" tabIndex={-1} className="sp-wrap">
        <p className="sp-code">Something went wrong</p>
        <h1>Sorry, this page didn&apos;t load.</h1>
        <p className="sp-lead">
          Please try again. If it keeps happening, email us at{" "}
          <a href="mailto:contact@iatsolutions.co">contact@iatsolutions.co</a>.
        </p>
        <div className="sp-links">
          <button type="button" className="sp-btn primary" onClick={tryAgain}>
            Try again
          </button>
          <Link href="/" className="sp-btn">
            Go to the home page
          </Link>
        </div>
      </main>
    </div>
  );
}
