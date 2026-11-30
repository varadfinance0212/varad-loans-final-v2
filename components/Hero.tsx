"use client";

import { FormEvent, useState } from "react";
import { submitNotification } from "@/lib/submit-notification";

const loans = ["Personal Loan", "Business Loan", "Home Loan", "Mortgage Loan", "Car Loan", "Two Wheeler Loan", "Balance Transfer Loan", "Loan Against Property"];

export default function Hero() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    const form = new FormData(e.currentTarget);
    try {
      await submitNotification({
        formType: "instant-apply",
        name: String(form.get("name") || ""),
        mobile: String(form.get("mobile") || ""),
        loanType: String(form.get("loanType") || ""),
        amount: String(form.get("amount") || ""),
      });
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to submit the form.");
    } finally {
      setSubmitting(false);
    }
  }
  return (
    <section id="home" className="hero-section">
      <div className="hero-orb hero-orb-one" /><div className="hero-orb hero-orb-two" />
      <div className="site-shell hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">Loan & Finance Assistance in Vadodara</div>
          <h1>Your Trusted Partner for <span>All Types of Loans</span></h1>
          <p className="hero-subtitle">Fast, Simple & Transparent Loan Solutions in Vadodara</p>
          <p className="hero-text">Get professional loan assistance for personal, business, home, mortgage and vehicle finance requirements.</p>
          <div className="hero-ctas">
            <a className="primary-cta" href="#instant-apply">Apply for Loan <b>→</b></a>
            <a className="secondary-cta" href="https://wa.me/918735930758?text=Hello%20Varad%20Loans%20%26%20Finance%20Advisor%2C%20I%20need%20loan%20assistance." target="_blank" rel="noreferrer">WhatsApp Now</a>
            <a className="secondary-cta" href="tel:+918735930758">Call Now</a>
          </div>
          <div className="trust-row">
            <div><strong>Vadodara</strong><span>Focused Service</span></div>
            <div><strong>Multiple</strong><span>Loan Options</span></div>
            <div><strong>Clear</strong><span>Guidance</span></div>
          </div>
        </div>
        <div id="instant-apply" className="apply-card gold-glow">
          <div className="apply-card-head"><span className="form-icon">₹</span><div><h2>Instant Loan Apply</h2><p>Fill your details & we&apos;ll contact you</p></div></div>
          {submitted ? (
            <div className="success-box"><h3>Thank you!</h3><p>Your enquiry has been submitted successfully. Our team will contact you soon.</p><a className="primary-cta" href="https://wa.me/918735930758?text=Hello%20Varad%20Loans%20%26%20Finance%20Advisor%2C%20I%20have%20submitted%20a%20loan%20enquiry." target="_blank" rel="noreferrer">WhatsApp Now</a></div>
          ) : (
            <form onSubmit={submit} className="apply-form">
              <label>Full Name<input required name="name" placeholder="Enter your full name" /></label>
              <label>Mobile Number<input required name="mobile" inputMode="numeric" pattern="[0-9]{10}" placeholder="10-digit mobile number" /></label>
              <label>Loan Type<select required name="loanType" defaultValue=""><option value="" disabled>Select loan type</option>{loans.map((loan)=><option key={loan}>{loan}</option>)}</select></label>
              <label>Required Loan Amount<input required name="amount" type="number" min="1" placeholder="Enter loan amount" /></label>
              <button className="apply-submit" type="submit" disabled={submitting}>{submitting ? "Submitting..." : "Apply Now"} <span>→</span></button>{error && <p className="form-error" role="alert">{error}</p>}
              <p className="form-note">🔒 Your information is kept private and used for your enquiry.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
