"use client";

import { useState } from "react";

/* ------------------------------------------------------------------
   Paste your Formspree endpoint here — replace YOUR_FORM_ID with the
   id from your form's URL (https://formspree.io/f/YOUR_FORM_ID).
   ------------------------------------------------------------------ */
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mrpzgjqa";

export default function ContactForm() {
  const [filled, setFilled] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [flash, setFlash] = useState(false);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.target;
    const data = new FormData(form);

    setStatus("sending");
    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus("sent");
        setFlash(true);
        setTimeout(() => setFlash(false), 2000);
        form.reset();
        setFilled(false);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <form id="cform" noValidate onSubmit={onSubmit}>
      <div className="two">
        <div className="field">
          <input type="text" id="name" name="name" placeholder=" " required />
          <label htmlFor="name">Full name</label>
        </div>
        <div className="field">
          <input type="text" id="company" name="company" placeholder=" " />
          <label htmlFor="company">Company</label>
        </div>
      </div>
      <div className="two">
        <div className="field">
          <input type="email" id="email" name="email" placeholder=" " required />
          <label htmlFor="email">Email address</label>
        </div>
        <div className="field">
          <input type="tel" id="phone" name="phone" placeholder=" " />
          <label htmlFor="phone">Phone (optional)</label>
        </div>
      </div>
      <div className="field">
        <select
          id="topic"
          name="topic"
          required
          defaultValue=""
          className={filled ? "filled" : undefined}
          onChange={(e) => setFilled(!!e.target.value)}
        >
          <option value="" disabled hidden></option>
          <option>Custom software</option>
          <option>AI / ML solution</option>
          <option>Website / E-commerce</option>
          <option>Mobile application</option>
          <option>Something else</option>
        </select>
        <label htmlFor="topic">What can we help with?</label>
        <svg className="chev" width="14" height="14" viewBox="0 0 14 14" fill="none">
          <path
            d="M3 5l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="field">
        <textarea id="msg" name="message" placeholder=" " required></textarea>
        <label htmlFor="msg">Tell us about your project</label>
      </div>

      {/* subject line shown in your inbox */}
      <input
        type="hidden"
        name="_subject"
        value="New enquiry from iattechnologies.com"
      />
      {/* honeypot — bots fill this, humans never see it */}
      <input
        type="text"
        name="_gotcha"
        tabIndex={-1}
        autoComplete="off"
        style={{ display: "none" }}
      />

      <button
        type="submit"
        className="submit"
        disabled={status === "sending"}
        style={flash ? { background: "#0E7C66" } : undefined}
      >
        {status === "sending" ? "Sending…" : "Send message"}{" "}
        <span className="arr">→</span>
      </button>

      <div className={status === "sent" ? "sent show" : "sent"} id="sent">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path
            d="M3 8l3.5 3.5L13 5"
            stroke="#0E7C66"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        Thanks — your message has been sent. We&apos;ll reply within one business day.
      </div>

      {status === "error" && (
        <div className="sent show" style={{ color: "#D7263D" }}>
          Something went wrong. Please try again, or email us directly at
          contact@iatsolutions.co
        </div>
      )}
    </form>
  );
}