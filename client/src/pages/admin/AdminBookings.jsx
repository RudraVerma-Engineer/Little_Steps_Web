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

export default function AdminBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get("/admin/bookings").then((res) => setBookings(res.data.bookings)).finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  return (
    <DashboardLayout title="Admin Dashboard" links={links}>
      <h1 className="font-display text-2xl font-semibold text-ink">All Bookings</h1>
      <div className="mt-6 flex flex-col gap-3">
        {bookings.map((b) => (
          <div key={b._id} className="card flex items-center justify-between p-4">
            <div>
              <p className="font-semibold text-ink">{b.parent?.fullName} — {b.center?.centerName}</p>
              <p className="text-xs text-ink/50">₹{b.amount} · {new Date(b.createdAt).toLocaleDateString()}</p>
            </div>
            <span className="rounded-full bg-sky-light px-3 py-1 text-xs font-semibold capitalize text-sky-dark">{b.status}</span>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
}
