"use client";

import { FormEvent } from "react";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export default function CibilScorePage() {
  function submitRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const mobile = String(form.get("mobile") || "").trim();
    const email = String(form.get("email") || "").trim();

    // PAN is intentionally not included in the WhatsApp message or sent to the API.
    const message = [
      "Hello Varad Loans & Finance Advisor,",
      "I would like to request Free CIBIL score assistance.",
      `Name: ${name}`,
      `Mobile: ${mobile}`,
      email ? `Email: ${email}` : "",
    ].filter(Boolean).join("\n");

    const whatsappNumber = `91${siteConfig.phone}`.replace(/\D/g, "");
    window.location.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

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
            <form onSubmit={submitRequest} className="cibil-request-form">
              <label>Full Name<input name="name" required minLength={2} /></label>
              <label>Mobile Number<input name="mobile" inputMode="numeric" pattern="[6-9][0-9]{9}" maxLength={10} required /></label>
              <label>Email Address<input name="email" type="email" required /></label>
              <label>PAN Number<input name="pan" maxLength={10} minLength={10} pattern="[A-Za-z]{5}[0-9]{4}[A-Za-z]" required /></label>
              <button type="submit">Continue on WhatsApp</button>
            </form>
            <p className="cibil-privacy-note">
              Your PAN is not sent through WhatsApp and this request is not stored
              in the website database. WhatsApp will open with your name, mobile
              number and email pre-filled. Please review the message and tap Send.
            </p>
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
