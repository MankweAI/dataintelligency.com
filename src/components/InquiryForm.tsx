"use client";

import { FormEvent, useState } from "react";

const REQUEST_OPTIONS = [
  "Request a sample dossier",
  "Check one distributor",
  "Check multiple distributors",
];

export function InquiryForm() {
  const [domain, setDomain] = useState("");
  const [email, setEmail] = useState("");
  const [request, setRequest] = useState(REQUEST_OPTIONS[0]);
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanDomain = domain.trim();
    const cleanEmail = email.trim();

    if (!cleanDomain || !cleanDomain.includes(".")) {
      setError("Enter your agency website, such as youragency.com.");
      return;
    }
    const emailInput = event.currentTarget.querySelector<HTMLInputElement>(
      'input[name="workEmail"]'
    );
    if (!cleanEmail || !emailInput?.validity.valid) {
      setError("Enter a valid work email address.");
      return;
    }

    setError(null);
    setSubmitted(true);
  }

  const mailtoSubject = encodeURIComponent(
    `Account dossier inquiry for ${domain.trim()}`
  );
  const mailtoBody = encodeURIComponent(
    `Agency website: ${domain.trim()}\nWork email: ${email.trim()}\nRequest: ${request}`
  );

  return (
    <div id="request-dossier" className="verify-banner inquiry-banner">
      <div className="inquiry-copy">
        <span className="inquiry-kicker">For ecommerce agencies</span>
        <h3>Request a sample dossier</h3>
        <p>
          Get a one-page sample or ask us to check a truck-parts distributor
          you want to work with.
        </p>
        <p className="inquiry-direct">
          Email us at{" "}
          <a
            href="mailto:briefings@dataintelligency.com"
            className="verify-email-link"
          >
            briefings@dataintelligency.com
          </a>
        </p>
      </div>

      <div className="inquiry-form-wrap">
        {submitted ? (
          <div className="inquiry-success" role="status">
            <div className="inquiry-success-title">
              Your email draft is ready
            </div>
            <p className="inquiry-success-body">
              Open the draft to review and send your request. If you want us
              to check a distributor, add its website before sending.
            </p>
            <div className="inquiry-success-actions">
              <a
                href={`mailto:briefings@dataintelligency.com?subject=${mailtoSubject}&body=${mailtoBody}`}
                className="btn-verify"
              >
                <span>Open email draft</span>
                <span aria-hidden="true" style={{ color: "#fbbf24" }}>
                  →
                </span>
              </a>
              <button
                type="button"
                className="inquiry-reset-btn"
                onClick={() => {
                  setSubmitted(false);
                  setDomain("");
                  setEmail("");
                  setRequest(REQUEST_OPTIONS[0]);
                  setError(null);
                }}
              >
                Start over
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="inquiry-form" noValidate>
            <div className="inquiry-row">
              <div>
                <label htmlFor="inquiry-domain" className="input-label">
                  Agency website
                </label>
                <input
                  id="inquiry-domain"
                  name="domain"
                  type="text"
                  value={domain}
                  onChange={(e) => {
                    setDomain(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="youragency.com"
                  inputMode="url"
                  autoComplete="url"
                  required
                  className="text-input inquiry-input"
                />
              </div>

              <div>
                <label htmlFor="inquiry-email" className="input-label">
                  Work email
                </label>
                <input
                  id="inquiry-email"
                  name="workEmail"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (error) setError(null);
                  }}
                  placeholder="you@youragency.com"
                  autoComplete="email"
                  required
                  className="text-input inquiry-input"
                />
              </div>
            </div>

            <div className="inquiry-row inquiry-row-submit">
              <div>
                <label htmlFor="inquiry-scope" className="input-label">
                  Request type
                </label>
                <select
                  id="inquiry-scope"
                  name="scope"
                  value={request}
                  onChange={(e) => setRequest(e.target.value)}
                  className="text-input inquiry-input"
                >
                  {REQUEST_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <button type="submit" className="inquiry-submit-btn">
                <span>Prepare email</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>

            {error && (
              <div className="portal-error inquiry-error" role="alert">
                {error}
              </div>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
