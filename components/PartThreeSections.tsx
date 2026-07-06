const features = [
  ["Quick Assistance", "Responsive guidance for your loan enquiry."],
  ["Simple Process", "A clear and easy enquiry journey."],
  ["Transparent Guidance", "Straightforward communication at each step."],
  ["Vadodara Focused", "Local loan assistance for Vadodara customers."],
];

const reasons = [
  ["Multiple Loan Options", "Explore suitable options across personal, business, home and vehicle finance needs."],
  ["Customer-Focused Guidance", "We understand your requirement and help you navigate the enquiry process."],
  ["Simple Process", "A straightforward process designed to make loan enquiries easier."],
  ["Transparent Assistance", "Clear communication about requirements, process and next steps."],
];

const highlights = ["Vadodara Focused", "Multiple Loan Options", "Personal Assistance", "Simple Enquiry Process"];

export default function PartThreeSections() {
  return (
    <>
      <section className="feature-strip" aria-label="Service highlights">
        <div className="site-shell feature-grid">
          {features.map(([title, text], index) => (
            <article className="feature-item" key={title}>
              <span className="feature-number">0{index + 1}</span>
              <div><h3>{title}</h3><p>{text}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="trusted-section">
        <div className="site-shell trusted-panel">
          <div>
            <span className="section-kicker">Trusted Loan Assistance</span>
            <h2>Guidance built around your loan requirement.</h2>
          </div>
          <p>We help customers explore loan options based on their requirements and applicable lender eligibility criteria.</p>
        </div>
      </section>

      <section className="why-section" id="services">
        <div className="site-shell">
          <div className="section-heading">
            <span className="section-kicker">Why Choose Us</span>
            <h2>Why Choose <span>Varad Loans?</span></h2>
            <p>Professional, customer-oriented loan assistance with a simple and transparent approach.</p>
          </div>
          <div className="reason-grid">
            {reasons.map(([title, text], index) => (
              <article className="reason-card" key={title}>
                <div className="reason-icon">{String(index + 1).padStart(2, "0")}</div>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="highlight-section">
        <div className="site-shell highlight-grid">
          {highlights.map((item, index) => (
            <article className="highlight-item" key={item}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{item}</strong>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
