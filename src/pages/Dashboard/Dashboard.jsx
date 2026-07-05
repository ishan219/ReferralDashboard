import { useCallback, useEffect, useState } from "react";
import Navbar from "../../components/Navbar/Navbar";
import { getReferrals } from "../../services/api";
import "./Dashboard.css";
import MetricCard from "../../components/MetricCard/MetricCard";
import ServiceSummary from "../../components/ServiceSummary/ServiceSummary";
import CopyField from "../../components/CopyField/CopyField";
import ReferralTable from "../../components/ReferralTable/ReferralTable";
import Pagination from "../../components/Pagination/Pagination";
import Footer from "../../components/Footer/Footer";

function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);

  const [loading, setLoading] = useState(true);
  const [tableLoading, setTableLoading] = useState(false);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("desc");

  const [currentPage, setCurrentPage] = useState(1);

  const rowsPerPage = 10;

  const fetchDashboard = useCallback(
    async (searchValue, sortValue, initial = false) => {
      if (initial) {
        setLoading(true);
      } else {
        setTableLoading(true);
      }

      setError("");

      const result = await getReferrals(searchValue, sortValue);

      if (result.ok) {
        setDashboardData(result.data.data);
      } else {
        setError(result.data.message || "Something went wrong");
      }

      if (initial) {
        setLoading(false);
      } else {
        setTableLoading(false);
      }
    },
    []
  );

  /* Initial page load */
  useEffect(() => {
    fetchDashboard("", "desc", true);
  }, [fetchDashboard]);

  /* Search & Sort only update the table */
  useEffect(() => {
    if (loading) return;

    const timer = setTimeout(() => {
      fetchDashboard(search, sort, false);
    }, 500);

    return () => clearTimeout(timer);
  }, [search, sort, loading, fetchDashboard]);

  useEffect(() => {
    setCurrentPage(1);
  }, [search, sort]);

  if (loading) {
    return (
      <>
        <div className="navbar-container">
          <Navbar />
        </div>

        <div className="dashboard-container">
          <div className="dashboard-content">
            <h1>Referral Dashboard</h1>

            <p className="dashboard-description">
              Track your referrals, earnings, and partner activity in one place.
            </p>

            <div className="dashboard-loading">
              <div className="loader"></div>
              <p>Loading dashboard...</p>
            </div>
          </div>

          <Footer />
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <Navbar />
        <h2 style={{ color: "red", margin: 40 }}>{error}</h2>
      </>
    );
  }

  const totalPages = Math.ceil(dashboardData.referrals.length / rowsPerPage);

  const startIndex = (currentPage - 1) * rowsPerPage;

  const currentRows = dashboardData.referrals.slice(
    startIndex,
    startIndex + rowsPerPage
  );

  return (
    <>
      <div className="navbar-container">
        <Navbar />
      </div>

      <div className="dashboard-container">
        <div className="dashboard-content">
          <h1>Referral Dashboard</h1>

          <p className="dashboard-description">
            Track your referrals, earnings, and partner activity in one place.
          </p>

          <div className="overview-section">
            <h2 className="section-title">Overview</h2>

            <div className="metrics-grid">
              {dashboardData.metrics.map((metric) => (
                <MetricCard key={metric.id} metric={metric} />
              ))}
            </div>
          </div>

          <ServiceSummary summary={dashboardData.serviceSummary} />

          <div className="referral-section">
            <h2 className="section-title">Refer friends and earn more</h2>

            <div className="copy-grid">
              <CopyField
                label="YOUR REFERRAL LINK"
                value={dashboardData.referral.link}
              />

              <CopyField
                label="YOUR REFERRAL CODE"
                value={dashboardData.referral.code}
              />
            </div>
          </div>

          <div className="table-section">
            <h2 className="section-title">All referrals</h2>

            <div className="table-controls">
              <div className="search-group">
                <label className="control-label">Search</label>

                <input
                  type="text"
                  placeholder="Name or service..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="search-input"
                />
              </div>

              <div className="sort-group">
                <label className="control-label">Sort by date</label>

                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  className="sort-select"
                >
                  <option value="desc">Newest first</option>
                  <option value="asc">Oldest first</option>
                </select>
              </div>
            </div>

            {tableLoading ? (
              <div className="table-loading">
                <div className="loader"></div>
              </div>
            ) : (
              <>
                <ReferralTable referrals={currentRows} />

                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  totalEntries={dashboardData.referrals.length}
                  rowsPerPage={rowsPerPage}
                  onPageChange={setCurrentPage}
                />
              </>
            )}
          </div>
        </div>

        <Footer />
      </div>
    </>
  );
}

export default Dashboard;