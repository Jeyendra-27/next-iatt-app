"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

// Client part of the navbar: only the open/close state and its behaviour.
// The logo and all links arrive as server-rendered props (see Navbar.js), so
// they are in the HTML even while the menu is closed. The closed panel is
// hidden with CSS (visibility) and `inert`, so it can't be focused or read.
export default function NavShell({ logo, panel }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Close on route change (adjusting state during render, as React
  // recommends, instead of in an effect).
  const [prevPath, setPrevPath] = useState(pathname);
  if (pathname !== prevPath) {
    setPrevPath(pathname);
    setOpen(false);
  }

  const navRef = useRef(null);
  const buttonRef = useRef(null);
  const panelRef = useRef(null);
  const wasOpen = useRef(false);

  // Mark the link for the current page (server HTML can't know the route).
  useEffect(() => {
    panelRef.current?.querySelectorAll("li > a[href]").forEach((a) => {
      if (a.getAttribute("href") === pathname) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }, [pathname]);

  useEffect(() => {
    const nav = navRef.current;
    if (!open) {
      // On close, focus returns to the menu button (unless the user has
      // already moved focus somewhere else on the page).
      if (wasOpen.current) {
        wasOpen.current = false;
        const active = document.activeElement;
        if (!active || active === document.body || nav?.contains(active)) {
          buttonRef.current?.focus({ preventScroll: true });
        }
      }
      return;
    }
    wasOpen.current = true;

    // Focus the first menu link.
    panelRef.current?.querySelector("a[href]")?.focus({ preventScroll: true });

    // Lock page scrolling behind the full-screen panel on phones.
    const body = document.body;
    const prevOverflow = body.style.overflow;
    if (matchMedia("(max-width: 767px)").matches) body.style.overflow = "hidden";

    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setOpen(false);
        return;
      }
      if (e.key !== "Tab" || !nav) return;
      // Keep Tab inside the bar + panel while the menu is open.
      const items = [...nav.querySelectorAll("a[href], button:not([disabled])")];
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onPointerDown = (e) => {
      if (nav && !nav.contains(e.target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  // Any link in the panel (pages or #anchors) closes the menu.
  const onPanelClick = (e) => {
    if (e.target.closest("a[href]")) setOpen(false);
  };

  return (
    <header className="site-header">
      <nav
        ref={navRef}
        aria-label="Main"
        className={`site-nav${open ? " is-open" : ""}`}
      >
        {/* One morphing shape: shadow, hairline edge and frosted glass share
            the same clip-path, which grows from the bar into the panel. */}
        <div className="nav-shadow" aria-hidden="true">
          <div />
        </div>
        <div className="nav-edge" aria-hidden="true" />
        <div className="nav-bg" aria-hidden="true" />

        <div className="nav-bar">
          {logo}
          <button
            ref={buttonRef}
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>

        <div
          ref={panelRef}
          id="site-menu"
          className="nav-panel"
          inert={!open}
          onClick={onPanelClick}
        >
          {panel}
        </div>
      </nav>
    </header>
  );
}
