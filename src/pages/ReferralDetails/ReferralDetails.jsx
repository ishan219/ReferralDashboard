import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import Navbar from "../../components/Navbar/Navbar";
import { getReferrals } from "../../services/api";
import "./ReferralDetails.css";

function ReferralDetails() {
  const { id } = useParams();

  const [referral, setReferral] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchReferral() {
      setLoading(true);
      setError("");
      setReferral(null);

      const result = await getReferrals("", "desc");

      if (result.ok) {
        const referrals = result.data.data.referrals;

        const selected = referrals.find(
          (item) => item.id === Number(id)
        );

        if (selected) {
          setReferral(selected);
        } else {
          setError("Referral not found");
        }
      } else {
        setError(result.data.message || "Something went wrong");
      }

      setLoading(false);
    }

    fetchReferral();
  }, [id]);

  if (loading) {
    return (
      <>
        <div className="navbar-container">
          <Navbar />
        </div>

        <div className="details-container">
          <Link to="/" className="back-link">
            ← Back to dashboard
          </Link>

          <div className="details-loading">
            <div className="loader"></div>
            <p>Loading details...</p>
          </div>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <div className="navbar-container">
          <Navbar />
        </div>

        <div className="details-container">
          <Link to="/" className="back-link">
            ← Back to dashboard
          </Link>

          <h2 className="details-error">
            {error}
          </h2>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="navbar-container">
        <Navbar />
      </div>

      <div className="details-container">
        <Link to="/" className="back-link">
          ← Back to dashboard
        </Link>

        <h1 className="details-title">
          Referral Details
        </h1>

        <p className="details-description">
          Full information for this referral partner.
        </p>

        <div className="details-card">
          <div className="details-header">
            <h2 className="customer-name">
              {referral.name}
            </h2>

            <span className="service-badge">
              {referral.serviceName}
            </span>
          </div>

          <div className="divider"></div>

          <div className="detail-row">
            <span>REFERRAL ID</span>
            <strong>{referral.id}</strong>
          </div>

          <div className="detail-row">
            <span>NAME</span>
            <strong>{referral.name}</strong>
          </div>

          <div className="detail-row">
            <span>SERVICE NAME</span>
            <strong>{referral.serviceName}</strong>
          </div>

          <div className="detail-row">
            <span>DATE</span>
            <strong>
              {referral.date.replace(/-/g, "/")}
            </strong>
          </div>

          <div className="detail-row">
            <span>PROFIT</span>
            <strong>
              ${referral.profit.toLocaleString()}
            </strong>
          </div>
        </div>
      </div>
    </>
  );
}

export default ReferralDetails;