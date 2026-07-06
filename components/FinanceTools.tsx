"use client";

import { useMemo, useState } from "react";

const loanTypes = [
  "Personal Loan",
  "Business Loan",
  "Home Loan",
  "Mortgage Loan",
  "Car Loan",
  "Two Wheeler Loan",
  "Balance Transfer Loan",
  "Loan Against Property",
];

const employmentTypes = [
  "Salaried",
  "Self Employed",
  "Business Owner",
  "Professional",
];

function money(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Number.isFinite(value) ? value : 0);
}

export default function FinanceTools() {
  const [amount, setAmount] = useState(500000);
  const [rate, setRate] = useState(10);
  const [tenure, setTenure] = useState(60);

  const emiResult = useMemo(() => {
    const principal = Math.max(amount, 0);
    const months = Math.max(tenure, 1);
    const monthlyRate = Math.max(rate, 0) / 12 / 100;
    const emi =
      monthlyRate === 0
        ? principal / months
        : (principal *
            monthlyRate *
            Math.pow(1 + monthlyRate, months)) /
          (Math.pow(1 + monthlyRate, months) - 1);
    const total = emi * months;
    return {
      emi,
      principal,
      interest: Math.max(total - principal, 0),
      total,
    };
  }, [amount, rate, tenure]);

  const [income, setIncome] = useState(50000);
  const [existingEmi, setExistingEmi] = useState(5000);
  const [loanType, setLoanType] = useState(loanTypes[0]);
  const [employment, setEmployment] = useState(employmentTypes[0]);
  const [eligibility, setEligibility] = useState<null | {
    amount: number;
    note: string;
  }>(null);

  function checkEligibility() {
    const safeIncome = Math.max(income, 0);
    const safeExisting = Math.max(existingEmi, 0);
    const indicativeMonthlyCapacity = Math.max(safeIncome * 0.5 - safeExisting, 0);
    const indicativeAmount = indicativeMonthlyCapacity * 48;
    setEligibility({
      amount: indicativeAmount,
      note:
        indicativeAmount > 0
          ? `Indicative estimate for ${loanType} (${employment}).`
          : "Existing EMI appears high against the entered monthly income.",
    });
  }

  return (
    <section className="finance-tools-section" id="emi-calculator">
      <div className="site-shell">
        <div className="section-heading">
          <p className="section-kicker">Smart Finance Tools</p>
          <h2>
            Calculate EMI & <span>Check Eligibility</span>
          </h2>
          <p>
            Use our simple tools to understand an estimated monthly EMI and get
            an indicative loan eligibility estimate.
          </p>
        </div>

        <div className="finance-tools-grid">
          <article className="finance-tool-card">
            <div className="tool-card-heading">
              <div className="tool-icon">₹</div>
              <div>
                <p className="section-kicker">EMI Calculator</p>
                <h3>Plan Your Monthly EMI</h3>
              </div>
            </div>

            <div className="tool-form">
              <label>
                Loan Amount
                <input
                  type="number"
                  min="0"
                  value={amount}
                  onChange={(event) => setAmount(Number(event.target.value))}
                />
              </label>
              <label>
                Interest Rate (% per annum)
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={rate}
                  onChange={(event) => setRate(Number(event.target.value))}
                />
              </label>
              <label>
                Loan Tenure (Months)
                <input
                  type="number"
                  min="1"
                  value={tenure}
                  onChange={(event) => setTenure(Number(event.target.value))}
                />
              </label>
            </div>

            <div className="emi-result-panel">
              <div className="emi-main-result">
                <span>Estimated Monthly EMI</span>
                <strong>{money(emiResult.emi)}</strong>
              </div>
              <div className="result-grid">
                <div><span>Principal Amount</span><strong>{money(emiResult.principal)}</strong></div>
                <div><span>Total Interest</span><strong>{money(emiResult.interest)}</strong></div>
                <div className="result-wide"><span>Total Amount Payable</span><strong>{money(emiResult.total)}</strong></div>
              </div>
            </div>
            <p className="tool-disclaimer">
              EMI calculation is an estimate for informational purposes only.
            </p>
          </article>

          <article className="finance-tool-card eligibility-card">
            <div className="tool-card-heading">
              <div className="tool-icon">✓</div>
              <div>
                <p className="section-kicker">Eligibility Checker</p>
                <h3>Check Indicative Eligibility</h3>
              </div>
            </div>

            <div className="tool-form">
              <label>
                Monthly Income
                <input
                  type="number"
                  min="0"
                  value={income}
                  onChange={(event) => setIncome(Number(event.target.value))}
                />
              </label>
              <label>
                Existing EMI
                <input
                  type="number"
                  min="0"
                  value={existingEmi}
                  onChange={(event) => setExistingEmi(Number(event.target.value))}
                />
              </label>
              <label>
                Loan Type
                <select value={loanType} onChange={(event) => setLoanType(event.target.value)}>
                  {loanTypes.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <label>
                Employment Type
                <select value={employment} onChange={(event) => setEmployment(event.target.value)}>
                  {employmentTypes.map((item) => <option key={item}>{item}</option>)}
                </select>
              </label>
              <button type="button" className="eligibility-button" onClick={checkEligibility}>
                Check Eligibility
              </button>
            </div>

            {eligibility && (
              <div className="eligibility-result" aria-live="polite">
                <span>Indicative Eligibility Estimate</span>
                <strong>{money(eligibility.amount)}</strong>
                <p>{eligibility.note}</p>
              </div>
            )}

            <p className="tool-disclaimer">
              This is only an indicative estimate. Final eligibility, approval,
              amount and terms depend on lender policies and verification.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
