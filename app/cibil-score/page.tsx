"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";
import { submitNotification } from "@/lib/submit-notification";

export default function CibilScorePage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    const form = new FormData(event.currentTarget);
    try {
      await submitNotification({
        formType: "cibil",
        name: String(form.get("name") || ""),
        mobile: String(form.get("mobile") || ""),
        email: String(form.get("email") || ""),
        pan: String(form.get("pan") || "").toUpperCase(),
      });
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to submit the form.");
    } finally {
      setSubmitting(false);
    }
  }

  const message = encodeURIComponent(
    "Hello Varad Loans & Finance Advisor, maine website par Free CIBIL request submit ki hai. Mujhe further assistance chahiye."
  );

  return (
    <main className="cibil-page">
      <section className="cibil-page-hero">
        <div className="site-shell cibil-page-shell">
          <Link href="/" className="cibil-back-link">← Back to Home</Link>
          <p className="section-kicker">Free CIBIL Request</p>
          <h1>Check Your <span>CIBIL Score — FREE</span></h1>
          <p>
            Submit your request for CIBIL score assistance and understand your
            credit profile better.
          </p>

          <div className="cibil-request-card">
            {!submitted ? (
              <form onSubmit={submitRequest} className="cibil-request-form">
                <label>Full Name<input name="name" required /></label>
                <label>Mobile Number<input name="mobile" inputMode="numeric" pattern="[0-9]{10}" required /></label>
                <label>Email Address<input name="email" type="email" required /></label>
                <label>PAN Number<input name="pan" maxLength={10} required /></label>
                <button type="submit" disabled={submitting}>{submitting ? "Submitting..." : "Submit CIBIL Request"}</button>{error && <p className="form-error" role="alert">{error}</p>}
              </form>
            ) : (
              <div className="cibil-success" aria-live="polite">
                <h2>Request Submitted Successfully</h2>
                <p>
                  Your request has been recorded in the website flow. For quick
                  assistance, continue on WhatsApp.
                </p>
                <a href={`https://wa.me/91${siteConfig.phone}?text=${message}`}>
                  WhatsApp Now
                </a>
              </div>
            )}
          </div>

          <p className="cibil-privacy-note">
            Final credit information and related services may depend on the
            applicable authorised credit bureau or service process.
          </p>
        </div>
      </section>
    </main>
  );
}
