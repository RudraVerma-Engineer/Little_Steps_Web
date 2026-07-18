import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";
import Loader from "../../components/Loader";
import { Link } from "react-router-dom";

const links = [
  { to: "/provider/dashboard", label: "Overview" },
  { to: "/provider/centers", label: "My Centers" },
  { to: "/provider/bookings", label: "Bookings" },
  { to: "/provider/verification", label: "Verification" },
  { to: "/provider/profile", label: "Profile" },
];

export default function ProviderDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/providers/stats").then((res) => setStats(res.data.stats)).finally(() => setLoading(false));
  }, []);

  return (
    <DashboardLayout title="Provider Dashboard" links={links}>
      <h1 className="font-display text-2xl font-semibold text-ink">Provider Overview</h1>

      {loading ? (
        <Loader />
      ) : (
        <>
          {stats?.verificationStatus !== "approved" && (
            <div className="mt-4 rounded-xl bg-apricot-light px-4 py-3 text-sm text-apricot-dark">
              Your account is <strong>{stats?.verificationStatus}</strong>. You need admin approval before
              creating centers. <Link to="/provider/verification" className="underline">Upload documents →</Link>
            </div>
          )}

          <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
            <div className="card p-5">
              <p className="text-sm text-ink/50">Centers</p>
              <p className="mt-1 font-display text-2xl font-semibold text-ink">{stats?.totalCenters}</p>
            </div>
            <div className="card p-5">
              <p className="text-sm text-ink/50">Total bookings</p>
              <p className="mt-1 font-display text-2xl font-semibold text-ink">{stats?.totalBookings}</p>
            </div>
            <div className="card p-5">
              <p className="text-sm text-ink/50">Pending</p>
              <p className="mt-1 font-display text-2xl font-semibold text-apricot-dark">{stats?.pendingBookings}</p>
            </div>
            <div className="card p-5">
              <p className="text-sm text-ink/50">Revenue</p>
              <p className="mt-1 font-display text-2xl font-semibold text-moss-dark">₹{stats?.revenue}</p>
            </div>
          </div>

          <Link to="/provider/centers" className="btn-primary mt-8 inline-flex">
            Manage My Centers
          </Link>
        </>
      )}
    </DashboardLayout>
  );
}
