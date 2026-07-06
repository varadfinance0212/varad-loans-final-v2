"use client";

import { FormEvent, useState } from "react";
import { siteConfig } from "@/lib/site-config";
import { submitNotification } from "@/lib/submit-notification";

const faqs = [
  ["What types of loans do you assist with?", "We provide assistance for personal, business, home, mortgage, vehicle and other listed loan requirements."],
  ["Do you guarantee loan approval?", "No. Final loan approval depends on lender policies, eligibility and verification."],
  ["How can I apply for a loan?", "You can submit the online application form or contact us through WhatsApp or Call."],
  ["Is the EMI Calculator result final?", "No. It provides an estimated EMI for informational purposes."],
  ["Do you provide services in Vadodara?", "Yes. This website is focused on loan assistance for customers in Vadodara."],
  ["How will you contact me after I submit an enquiry?", "Our team may contact you by phone, WhatsApp or email regarding your submitted requirement."],
];

const loans = ["Personal Loan", "Business Loan", "Home Loan", "Mortgage Loan", "Car Loan", "Two Wheeler Loan", "Balance Transfer Loan", "Loan Against Property"];

export default function FaqContact() {
  const [open, setOpen] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);
    const form = new FormData(event.currentTarget);
    try {
      await submitNotification({
        formType: "contact",
        name: String(form.get("name") || ""),
        mobile: String(form.get("mobile") || ""),
        email: String(form.get("email") || ""),
        loanType: String(form.get("loanType") || ""),
        message: String(form.get("message") || ""),
      });
      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to submit the form.");
    } finally {
      setSubmitting(false);
    }
  }

  const whatsappMessage = encodeURIComponent("Hello Varad Loans & Finance Advisor, maine website par loan enquiry submit ki hai. Mujhe further assistance chahiye.");

  return (
    <>
      <section className="faq-section" id="faq">
        <div className="site-shell faq-shell">
          <div className="section-heading">
            <p className="section-kicker">Frequently Asked Questions</p>
            <h2>Questions? <span>We Have Answers</span></h2>
            <p>Simple answers to common questions about our loan assistance process.</p>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer], index) => (
              <article className={`faq-item ${open === index ? "faq-open" : ""}`} key={question}>
                <button type="button" onClick={() => setOpen(open === index ? -1 : index)} aria-expanded={open === index}>
                  <span>{question}</span><b>{open === index ? "−" : "+"}</b>
                </button>
                {open === index && <p>{answer}</p>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact-us">
        <div className="site-shell">
          <div className="section-heading">
            <p className="section-kicker">Contact Us</p>
            <h2>Have a Loan Requirement? <span>Get in Touch</span></h2>
            <p>Connect with Varad Loans & Finance Advisor for professional loan assistance.</p>
          </div>

          <div className="contact-grid">
            <div className="contact-info-card">
              <h3>Contact Information</h3>
              <a href={`tel:${siteConfig.phone}`}><small>Call / WhatsApp</small><strong>{siteConfig.phone}</strong></a>
              <a href={`mailto:${siteConfig.email}`}><small>Email</small><strong>{siteConfig.email}</strong></a>
              <div className="contact-detail"><small>Office Address</small><strong>Vadodara</strong></div>
              <div className="map-frame">
                <iframe title="Vadodara map" src="https://www.google.com/maps?q=Vadodara%2C%20Gujarat&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
              </div>
            </div>

            <div className="enquiry-card">
              <h3>Send Us a Message</h3>
              {!submitted ? (
                <form onSubmit={submit} className="contact-form">
                  <label>Full Name<input required name="name" placeholder="Enter your full name" /></label>
                  <label>Mobile Number<input required name="mobile" inputMode="tel" placeholder="Enter mobile number" /></label>
                  <label>Email<input type="email" name="email" placeholder="Enter email address" /></label>
                  <label>Loan Type<select required name="loanType" defaultValue=""><option value="" disabled>Select loan type</option>{loans.map((loan) => <option key={loan}>{loan}</option>)}</select></label>
                  <label>Message<textarea name="message" rows={4} placeholder="Tell us about your loan requirement" /></label>
                  <button className="contact-submit" type="submit" disabled={submitting}>{submitting ? "Submitting..." : "Send Message"}</button>{error && <p className="form-error" role="alert">{error}</p>}
                </form>
              ) : (
                <div className="contact-success" aria-live="polite">
                  <div className="success-mark">✓</div>
                  <h3>Enquiry Submitted Successfully</h3>
                  <p>Thank you for contacting Varad Loans & Finance Advisor. You can continue on WhatsApp for further assistance.</p>
                  <a href={`https://wa.me/91${siteConfig.phone}?text=${whatsappMessage}`} target="_blank" rel="noreferrer">WhatsApp Now</a>
                  <button type="button" onClick={() => setSubmitted(false)}>Send another enquiry</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
