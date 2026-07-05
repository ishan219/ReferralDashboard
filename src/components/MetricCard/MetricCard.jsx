import "./MetricCard.css";

import {
  FaDollarSign,
  FaPercent,
  FaLink,
  FaTags,
  FaWallet,
  FaPiggyBank,
  FaUsers,
  FaUniversity,
} from "react-icons/fa";

const icons = {
  balance: <FaDollarSign size={22} />,
  discountPct: <FaPercent size={22} />,
  totalRef: <FaLink size={22} />,
  discountAmt: <FaTags size={22} />,
  commissionAmt: <FaWallet size={22} />,
  totalEarn: <FaPiggyBank size={22} />,
  commissionDisc: <FaUsers size={22} />,
  bankTransfer: <FaUniversity size={22} />,
};

function MetricCard({ metric }) {
  return (
    <div className="metric-card">

      <div className="metric-icon">
        {icons[metric.id] || "X"}
      </div>

      <div className="metric-value">
        {metric.value}
      </div>

      <div className="metric-label">
        {metric.label}
      </div>

    </div>
  );
}

export default MetricCard;