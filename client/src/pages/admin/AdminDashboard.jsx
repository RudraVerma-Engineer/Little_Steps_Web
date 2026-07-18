import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";
import Loader from "../../components/Loader";

const links = [
  { to: "/admin/dashboard", label: "Overview" },
  { to: "/admin/providers", label: "Providers" },
  { to: "/admin/users", label: "Users" },
  { to: "/admin/centers", label: "Centers" },
  { to: "/admin/bookings", label: "Bookings" },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/admin/stats").then((res) => setStats(res.data.stats)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  const cards = [
    { label: "Total users", value: stats.totalUsers },
    { label: "Parents", value: stats.totalParents },
    { label: "Providers", value: stats.totalProviders },
    { label: "Centers", value: stats.totalCenters },
    { label: "Bookings", value: stats.totalBookings },
    { label: "Pending verifications", value: stats.pendingVerifications, accent: "text-apricot-dark" },
    { label: "Revenue", value: `₹${stats.totalRevenue}`, accent: "text-moss-dark" },
  ];

  return (
    <DashboardLayout title="Admin Dashboard" links={links}>
      <h1 className="font-display text-2xl font-semibold text-ink">Platform Overview</h1>
      <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="card p-5">
            <p className="text-sm text-ink/50">{c.label}</p>
            <p className={`mt-1 font-display text-2xl font-semibold ${c.accent || "text-ink"}`}>{c.value}</p>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
