"use client";

import { useState } from "react";

/* ------------------------------------------------------------------
   Paste your Formspree endpoint here — replace YOUR_FORM_ID with the
   id from your form's URL (https://formspree.io/f/YOUR_FORM_ID).
   ------------------------------------------------------------------ */
const FORMSPREE_ENDPOINT = "https://formspree.io/f/mrpzgjqa";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Required fields, in on-screen order, with the message shown when invalid.
const REQUIRED = [
  ["name", "name", (v) => (v.trim() ? "" : "Please enter your name.")],
  [
    "email",
    "email",
    (v) =>
      !v.trim()
        ? "Please enter your email address."
        : EMAIL_RE.test(v.trim())
          ? ""
          : "Please enter a valid email address, like name@company.com.",
  ],
  ["topic", "topic", (v) => (v ? "" : "Please choose what we can help with.")],
  ["msg", "message", (v) => (v.trim() ? "" : "Please tell us a little about your project.")],
];

// Marks a label as required: a visible asterisk plus text for screen readers.
function Req() {
  return (
    <>
      <span className="req" aria-hidden="true">
        {" "}*
      </span>
      <span className="sr-only"> (required)</span>
    </>
  );
}

export default function ContactForm() {
  const [filled, setFilled] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [flash, setFlash] = useState(false);
  const [errors, setErrors] = useState({}); // { fieldId: message }

  // Props that link a field to its error message.
  const errProps = (id) =>
    errors[id]
      ? { "aria-invalid": true, "aria-describedby": `${id}-err` }
      : {};
  const errText = (id) =>
    errors[id] ? (
      <p className="ferr" id={`${id}-err`}>
        {errors[id]}
      </p>
    ) : null;

  // Clear a field's error as soon as the visitor edits it.
  const onEdit = (e) => {
    const id = e.target.id;
    if (id && errors[id]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.target;
    const found = {};
    for (const [id, name, check] of REQUIRED) {
      const msg = check(String(form.elements[name]?.value ?? ""));
      if (msg) found[id] = msg;
    }
    setErrors(found);
    const firstInvalid = REQUIRED.find(([id]) => found[id]);
    if (firstInvalid) {
      form.querySelector(`#${firstInvalid[0]}`)?.focus();
      return;
    }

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
    <form id="cform" noValidate onSubmit={onSubmit} onInput={onEdit} onChange={onEdit}>
      <div className="two">
        <div className="field">
          <input
            type="text"
            id="name"
            name="name"
            placeholder=" "
            autoComplete="name"
            required
            aria-required="true"
            {...errProps("name")}
          />
          <label htmlFor="name">
            Full name<Req />
          </label>
          {errText("name")}
        </div>
        <div className="field">
          <input
            type="text"
            id="company"
            name="company"
            placeholder=" "
            autoComplete="organization"
          />
          <label htmlFor="company">Company</label>
        </div>
      </div>
      <div className="two">
        <div className="field">
          <input
            type="email"
            id="email"
            name="email"
            placeholder=" "
            autoComplete="email"
            required
            aria-required="true"
            {...errProps("email")}
          />
          <label htmlFor="email">
            Email address<Req />
          </label>
          {errText("email")}
        </div>
        <div className="field">
          <input type="tel" id="phone" name="phone" placeholder=" " autoComplete="tel" />
          <label htmlFor="phone">Phone (optional)</label>
        </div>
      </div>
      <div className="field">
        <select
          id="topic"
          name="topic"
          required
          aria-required="true"
          defaultValue=""
          className={filled ? "filled" : undefined}
          onChange={(e) => setFilled(!!e.target.value)}
          {...errProps("topic")}
        >
          <option value="" disabled hidden></option>
          <option>Custom software</option>
          <option>AI / ML solution</option>
          <option>Website / E-commerce</option>
          <option>Mobile application</option>
          <option>Something else</option>
        </select>
        <label htmlFor="topic">
          What can we help with?<Req />
        </label>
        <svg className="chev" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
          <path
            d="M3 5l4 4 4-4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {errText("topic")}
      </div>
      <div className="field">
        <textarea
          id="msg"
          name="message"
          placeholder=" "
          required
          aria-required="true"
          {...errProps("msg")}
        ></textarea>
        <label htmlFor="msg">
          Tell us about your project<Req />
        </label>
        {errText("msg")}
      </div>

      {/* subject line shown in your inbox */}
      <input
        type="hidden"
        name="_subject"
        value="New enquiry from iatsolutions.co"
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
        <span className="arr" aria-hidden="true">→</span>
      </button>

      {/* Announced to screen readers when the result changes. One wrapper so
          the form layout (which spaces its children evenly) is unchanged. */}
      <div>
      <div role="status" aria-live="polite">
        <div className={status === "sent" ? "sent show" : "sent"} id="sent">
          {status === "sent" && (
            <>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path
                  d="M3 8l3.5 3.5L13 5"
                  stroke="#0E7C66"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Thanks — your message has been sent. We&apos;ll reply within one business day.
            </>
          )}
        </div>
      </div>

      <div role="alert">
        {status === "error" && (
          <div className="sent show" style={{ color: "#D7263D" }}>
            Something went wrong. Please try again, or email us directly at
            contact@iatsolutions.co
          </div>
        )}
      </div>
      </div>
    </form>
  );
}
