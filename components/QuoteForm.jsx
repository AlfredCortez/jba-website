"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useId, useState } from "react";
import { findBuilding } from "@/data/buildings";
import { site } from "@/data/site";

// This key is meant to be public: it can only send mail to the inbox it was made for.
const ACCESS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;

const BUILDING_TYPES = ["City apartments", "Warehouse", "Business park", "Other commercial", "Home"];

const LABELS = {
  name: "Name",
  company: "Company or property",
  phone: "Phone",
  zip: "ZIP code",
  email: "Email",
  address: "Property address",
  building: "Type of building",
  contact: "Best way to reach you",
  project: "About the project",
};

function Field({ name, optional, children, ...inputProps }) {
  const id = useId(); // two forms can appear on one page without clashing ids
  return (
    <div className="field">
      <label htmlFor={id}>
        {LABELS[name]}
        {optional && " (optional)"}
      </label>
      {children ? children(id) : <input id={id} name={name} required={!optional} {...inputProps} />}
    </div>
  );
}

export function QuoteForm({ title, full = false, startBuilding, startProject = "" }) {
  const [status, setStatus] = useState("editing"); // editing, sending, sent or review
  const [error, setError] = useState("");
  const [summary, setSummary] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    const answers = Object.fromEntries(new FormData(event.currentTarget));

    // No key yet: write the request out so the visitor can email it.
    if (!ACCESS_KEY) {
      const lines = Object.entries(LABELS).filter(([name]) => answers[name]);
      setSummary(lines.map(([name, label]) => `${label}: ${answers[name]}`).join("\n"));
      setCopied(false);
      setStatus("review");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ access_key: ACCESS_KEY, subject: "Shade quote request", ...answers }),
      });
      const result = await response.json();
      if (!response.ok || !result.success) throw new Error("The form service refused the request");
      setStatus("sent");
    } catch {
      setError(`That didn't go through. Check your connection and try again, or call ${site.phone}.`);
      setStatus("editing");
    }
  }

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch {
      setError("Copying was blocked. Select the text above and copy it.");
    }
  }

  if (status === "sent") {
    return (
      <div className="form-result" role="status">
        <h2>Request sent</h2>
        <p>Thanks. We'll contact you about your project. Need us sooner? Call {site.phone}.</p>
      </div>
    );
  }

  const mailLink = `mailto:${site.email}?subject=${encodeURIComponent("Shade quote request")}&body=${encodeURIComponent(summary)}`;

  return (
    <>
      {status === "review" && (
        <div className="form-result" role="status">
          <h2>One more step: send it</h2>
          <p>
            Your request is written out below. Email it to {site.email}, or call {site.phone}.
          </p>
          <pre>{summary}</pre>
          {error && <p className="form-error">{error}</p>}
          <div className="button-row">
            <a className="button" href={mailLink}>
              Open in email
            </a>
            <button type="button" className="button button-light" onClick={copySummary}>
              {copied ? "Copied" : "Copy text"}
            </button>
            <button type="button" className="button button-light" onClick={() => setStatus("editing")}>
              Edit
            </button>
          </div>
        </div>
      )}
      {/* Hidden rather than removed, so "Edit" brings back what was typed. */}
      <form className="quote-form" onSubmit={handleSubmit} hidden={status === "review"}>
        {/* Spam trap: hidden from people, but bots fill in every box. Web3Forms rejects
            any request where this is checked. */}
        <input type="checkbox" name="botcheck" className="bot-trap" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        {title && <h2>{title}</h2>}
        <Field name="name" autoComplete="name" />
        <Field name="company" autoComplete="organization" optional />
        <div className="field-pair">
          <Field name="phone" type="tel" autoComplete="tel" />
          <Field
            name="zip"
            inputMode="numeric"
            autoComplete="postal-code"
            pattern="[0-9]{5}"
            maxLength={5}
            title="5-digit ZIP code"
          />
        </div>
        <Field name="email" type="email" autoComplete="email" />
        {full && <Field name="address" autoComplete="street-address" optional />}
        <Field name="building">
          {(id) => (
            <select id={id} name="building" defaultValue={startBuilding}>
              {BUILDING_TYPES.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          )}
        </Field>
        {full && (
          <>
            <Field name="contact">
              {(id) => (
                <select id={id} name="contact">
                  <option>Phone call</option>
                  <option>Email</option>
                </select>
              )}
            </Field>
            <Field name="project" optional>
              {(id) => <textarea id={id} name="project" defaultValue={startProject} />}
            </Field>
          </>
        )}
        {error && status === "editing" && (
          <p className="form-error" role="alert">
            {error}
          </p>
        )}
        <button className="button" disabled={status === "sending"}>
          {status === "sending" ? "Sending" : "Request my quote"}
        </button>
        <p className="small">
          We use your details only to reply about your project. <Link href="/privacy">Privacy</Link>
        </p>
      </form>
    </>
  );
}

// Fills in the building and design when the visitor arrives from another page.
export default function QuoteFormFromLink() {
  const params = useSearchParams();
  const design = params.get("design");
  return (
    <QuoteForm
      full
      startBuilding={findBuilding(params.get("building"))?.quoteOption}
      startProject={design ? `My design: ${design}.` : ""}
    />
  );
}
