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

export default function AdminCenters() {
  const [centers, setCenters] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/admin/centers").then((res) => setCenters(res.data.centers)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <DashboardLayout title="Admin Dashboard" links={links}>
      <h1 className="font-display text-2xl font-semibold text-ink">All Centers</h1>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {centers.map((c) => (
          <div key={c._id} className="card p-4">
            <p className="font-semibold text-ink">{c.centerName}</p>
            <p className="text-xs text-ink/50">{c.address}</p>
            <p className="text-xs text-ink/50">Owner: {c.provider?.user?.fullName}</p>
            <p className="mt-2 text-sm text-ink/70">{c.availableCapacity}/{c.capacity} spots · ₹{c.pricing?.monthly}/mo</p>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
