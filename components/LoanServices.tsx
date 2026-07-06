const services = [
  { icon: "₹", title: "Personal Loan", text: "Financial assistance for personal requirements and planned expenses." },
  { icon: "↗", title: "Business Loan", text: "Loan assistance to support business requirements and growth plans." },
  { icon: "⌂", title: "Home Loan", text: "Make your home plans easier with home loan assistance.", rate: "Interest Rate Starting from 7.20%*" },
  { icon: "▣", title: "Mortgage Loan", text: "Explore finance options against eligible property." },
  { icon: "◆", title: "Car Loan", text: "Finance assistance for new and used car requirements." },
  { icon: "◈", title: "Two Wheeler Loan", text: "Loan assistance for eligible two-wheeler purchases." },
  { icon: "⇄", title: "Balance Transfer Loan", text: "Explore eligible loan balance transfer options." },
  { icon: "▤", title: "Loan Against Property", text: "Finance assistance against eligible residential or commercial property." },
];

export default function LoanServices() {
  return (
    <>
      <section className="services-section" id="services">
        <div className="site-shell">
          <div className="section-heading">
            <p className="section-kicker">Our Loan Services</p>
            <h2>Financial solutions for your <span>important requirements.</span></h2>
            <p>Explore loan assistance for personal, business, home, vehicle and property-related requirements.</p>
          </div>
          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <div className="service-icon" aria-hidden="true">{service.icon}</div>
                <h3>{service.title}</h3>
                <p>{service.text}</p>
                {service.rate && <strong className="rate-highlight">{service.rate}</strong>}
                <a className="service-apply" href="#instant-apply">Apply Now <span>→</span></a>
              </article>
            ))}
          </div>
          <p className="rate-disclaimer">*Interest rates are indicative and may vary based on lender policies, customer profile, eligibility and applicable terms.</p>
        </div>
      </section>

      <section className="assistance-section">
        <div className="site-shell">
          <div className="assistance-banner">
            <div>
              <p className="section-kicker">Instant Loan Assistance</p>
              <h2>Need Help Choosing the <span>Right Loan?</span></h2>
              <p>Connect with Varad Loans &amp; Finance Advisor for professional loan assistance in Vadodara.</p>
            </div>
            <div className="assistance-actions">
              <a className="primary-cta" href="tel:+918735930758">☎ Call Now</a>
              <a className="whatsapp-assist" href="https://wa.me/918735930758?text=Hello%20Varad%20Loans%20%26%20Finance%20Advisor%2C%20I%20need%20loan%20assistance." target="_blank" rel="noreferrer">WhatsApp Now</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
