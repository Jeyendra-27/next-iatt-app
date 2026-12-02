"use client"; // Error boundaries must be Client Components

// Last-resort error page: replaces the root layout, so it needs its own
// <html>, <body> and inline styles (global CSS and fonts may not be loaded).
export default function GlobalError({ retry, reset }) {
  const tryAgain = () => (retry ?? reset)?.();
  const button = {
    display: "inline-block",
    marginTop: 28,
    padding: "12px 22px",
    borderRadius: 99,
    border: "none",
    background: "#0D1B33",
    color: "#fff",
    font: "600 1rem system-ui, sans-serif",
    cursor: "pointer",
  };
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#F6F8FC",
          color: "#0D1B33",
          font: "16px/1.6 system-ui, sans-serif",
          padding: 24,
        }}
      >
        <title>Something went wrong — IAT Solutions</title>
        <main style={{ maxWidth: 560 }}>
          <h1 style={{ fontSize: "2rem", lineHeight: 1.2, margin: 0 }}>
            Sorry, something went wrong.
          </h1>
          <p style={{ marginTop: 16, color: "#56688A" }}>
            Please try again. If it keeps happening, email us at{" "}
            <a href="mailto:contact@iatsolutions.co" style={{ color: "#2742F5" }}>
              contact@iatsolutions.co
            </a>
            .
          </p>
          <button type="button" style={button} onClick={tryAgain}>
            Try again
          </button>
        </main>
      </body>
    </html>
  );
}
