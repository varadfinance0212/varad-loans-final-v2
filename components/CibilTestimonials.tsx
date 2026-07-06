"use client";

import { useState } from "react";

const reviews = [
  {
    name: "Jayesh Sonar",
    loanType: "Personal Loan",
    review:
      "Very professional team and quick loan approval. Best service with minimal documentation. Highly recommended for anyone looking for a hassle-free loan.",
  },
  {
    name: "Dipali Shinde",
    loanType: "Personal Loan",
    review:
      "I got my personal loan approved within 24 hours. The process was very smooth and transparent. Thank you Varad Loans & Finance Advisor for the excellent support!",
  },
];

export default function CibilTestimonials() {
  const [activeReview, setActiveReview] = useState(0);
  const review = reviews[activeReview];

  function previousReview() {
    setActiveReview((current) => (current - 1 + reviews.length) % reviews.length);
  }

  function nextReview() {
    setActiveReview((current) => (current + 1) % reviews.length);
  }

  return (
    <>
      <section className="cibil-section" id="cibil-score">
        <div className="site-shell cibil-layout">
          <div className="cibil-copy">
            <p className="section-kicker">Know Your Credit Profile</p>
            <h2>
              Check Your CIBIL Score <span>— FREE</span>
            </h2>
            <p>
              Submit your request for CIBIL score assistance and understand your
              credit profile better before exploring a loan requirement.
            </p>
            <a className="cibil-button" href="/cibil-score">
              Check CIBIL Score
            </a>
            <small>
              CIBIL assistance is informational. Loan approval remains subject
              to lender eligibility, verification and policies.
            </small>
          </div>

          <div className="credit-visual" aria-hidden="true">
            <div className="credit-card-shell">
              <div className="credit-card-topline">
                <span>Credit Profile</span>
                <strong>FREE</strong>
              </div>
              <div className="credit-gauge">
                <div className="credit-gauge-center">
                  <span>Understand</span>
                  <strong>Your Score</strong>
                </div>
              </div>
              <div className="credit-bars">
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonials-section" id="reviews">
        <div className="site-shell">
          <div className="section-heading">
            <p className="section-kicker">Customer Reviews</p>
            <h2>
              What Our <span>Customers Say</span>
            </h2>
            <p>
              Read feedback shared by customers about their experience with
              Varad Loans & Finance Advisor.
            </p>
          </div>

          <div className="testimonial-slider">
            <button
              type="button"
              className="review-arrow"
              aria-label="Previous review"
              onClick={previousReview}
            >
              ←
            </button>

            <article className="review-card" aria-live="polite">
              <div className="review-quote">“</div>
              <div className="review-stars" aria-label="5 star review">
                ★ ★ ★ ★ ★
              </div>
              <blockquote>{review.review}</blockquote>
              <div className="review-divider" />
              <strong>{review.name}</strong>
              <span>{review.loanType}</span>
            </article>

            <button
              type="button"
              className="review-arrow"
              aria-label="Next review"
              onClick={nextReview}
            >
              →
            </button>
          </div>

          <div className="review-dots" aria-label="Review navigation">
            {reviews.map((item, index) => (
              <button
                key={item.name}
                type="button"
                className={index === activeReview ? "active" : ""}
                aria-label={`Show ${item.name} review`}
                onClick={() => setActiveReview(index)}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
