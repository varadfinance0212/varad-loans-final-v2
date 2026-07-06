const steps = [
  { number: "01", icon: "↗", title: "Apply Online", text: "Submit your basic loan requirement through our simple online enquiry flow." },
  { number: "02", icon: "◎", title: "Initial Guidance", text: "We review your enquiry and understand your loan requirement and next steps." },
  { number: "03", icon: "◇", title: "Loan Process Assistance", text: "Get clear guidance for the applicable lender process and requirement flow." },
  { number: "04", icon: "✓", title: "Lender Decision", text: "Final approval, rate and terms remain subject to lender eligibility and policies." },
];

export default function LoanProcess() {
  return (
    <section className="loan-process-section" id="loan-process">
      <div className="site-shell">
        <div className="section-heading">
          <p className="section-kicker">Simple Loan Journey</p>
          <h2>Get Your Loan in <span>4 Easy Steps</span></h2>
          <p>A clear assistance flow designed to help you understand the loan enquiry process.</p>
        </div>
        <div className="process-grid">
          <div className="process-line" aria-hidden="true" />
          {steps.map((step) => (
            <article className="process-step" key={step.number}>
              <div className="process-icon-wrap">
                <span className="process-number">{step.number}</span>
                <div className="process-icon" aria-hidden="true">{step.icon}</div>
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
        <p className="process-disclaimer">Loan approval and final terms are determined by the relevant lender based on eligibility, verification and applicable policies.</p>
      </div>
    </section>
  );
}
