import { useNavigate } from "react-router-dom";
import "./ReferralTable.css";

function ReferralTable({ referrals }) {
  const navigate = useNavigate();

  const formatProfit = (profit) => {
    return `$${profit.toLocaleString()}`;
  };

  return (
    <table className="referral-table">
      <thead>
        <tr>
          <th>NAME</th>
          <th>SERVICE</th>
          <th>DATE</th>
          <th>PROFIT</th>
        </tr>
      </thead>

      <tbody>
        {referrals.map((item) => (
          <tr
            key={item.id}
            className="clickable-row"
            onClick={() => navigate(`/referral/${item.id}`)}
          >
            <td>{item.name}</td>
            <td>{item.serviceName}</td>
            <td>{item.date.replace(/-/g, "/")}</td>
            <td className="profit">
              {formatProfit(item.profit)}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default ReferralTable;