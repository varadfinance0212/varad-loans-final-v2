"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { siteConfig as SITE } from "@/lib/site-config";

const quickLinks = [
  ["Home", "#top"],
  ["About Us", "#about"],
  ["Services", "#services"],
  ["EMI Calculator", "#emi-calculator"],
  ["CIBIL Score", "#cibil-score"],
  ["Contact Us", "#contact-us"],
];

export default function FooterFloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const whatsappMessage = encodeURIComponent(
    "Hello Varad Loans & Finance Advisor, mujhe loan assistance chahiye."
  );

  return (
    <>
      <footer className="site-footer">
        <div className="site-shell footer-grid">
          <div className="footer-brand">
            <Image
              src="/varad-logo-reference.png"
              alt="Varad Loans & Finance Advisor"
              width={108}
              height={108}
              className="footer-logo"
            />
            <h2>VARAD</h2>
            <p className="footer-brand-name">Loans & Finance Advisor</p>
            <p>
              Professional loan assistance and finance guidance in Vadodara.
            </p>
          </div>

          <div className="footer-column">
            <h3>Quick Links</h3>
            <nav aria-label="Footer navigation">
              {quickLinks.map(([label, href]) => (
                <a href={href} key={label}>{label}</a>
              ))}
            </nav>
          </div>

          <div className="footer-column">
            <h3>Contact</h3>
            <a href={`tel:${SITE.phone}`}>Call: {SITE.phone}</a>
            <a href={`https://wa.me/91${SITE.phone}?text=${whatsappMessage}`}>
              WhatsApp: {SITE.phone}
            </a>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            <p>Office Address: Vadodara</p>
          </div>
        </div>

        <div className="site-shell footer-disclaimer">
          <p>
            Loan approval, interest rates and terms are subject to lender
            policies, customer eligibility and verification. Varad Loans &
            Finance Advisor provides loan assistance and advisory support.
          </p>
          <span>© {new Date().getFullYear()} Varad Loans & Finance Advisor.</span>
        </div>
      </footer>

      <div className="floating-actions" aria-label="Quick contact actions">
        <a
          className="floating-action whatsapp-action"
          href={`https://wa.me/91${SITE.phone}?text=${whatsappMessage}`}
          aria-label="WhatsApp Varad Loans"
        >
          WA
        </a>
        <a
          className="floating-action call-action"
          href={`tel:${SITE.phone}`}
          aria-label="Call Varad Loans"
        >
          ☎
        </a>
        {showTop && (
          <button
            className="floating-action top-action"
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          >
            ↑
          </button>
        )}
      </div>
    </>
  );
}
