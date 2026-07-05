import "./ServiceSummary.css";

function ServiceSummary({ summary }) {
  return (
    <div className="service-summary">
      <h3>Service summary</h3>

      <div className="summary-grid">
        <div className="summary-card">
          <p className="summary-title">SERVICE</p>

          <a
            href="/"
            className="summary-link"
            onClick={(e) => e.preventDefault()}
          >
            {summary.service}
          </a>
        </div>

        <div className="summary-card">
          <p className="summary-title">YOUR REFERRALS</p>
          <h4>{summary.yourReferrals}</h4>
        </div>

        <div className="summary-card">
          <p className="summary-title">ACTIVE REFERRALS</p>
          <h4>{summary.activeReferrals}</h4>
        </div>

        <div className="summary-card">
          <p className="summary-title">TOTAL REF. EARNINGS</p>
          <h4>{summary.totalRefEarnings}</h4>
        </div>
      </div>
    </div>
  );
}

export default ServiceSummary;
