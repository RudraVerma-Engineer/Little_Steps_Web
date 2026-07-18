import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";
import Loader from "../../components/Loader";

const links = [
  { to: "/provider/dashboard", label: "Overview" },
  { to: "/provider/centers", label: "My Centers" },
  { to: "/provider/bookings", label: "Bookings" },
  { to: "/provider/verification", label: "Verification" },
  { to: "/provider/profile", label: "Profile" },
];

export default function ProviderBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    api.get("/bookings/provider").then((res) => setBookings(res.data.bookings)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const updateStatus = async (id, status) => {
    await api.put(`/bookings/${id}/status`, { status });
    load();
  };

  return (
    <DashboardLayout title="Provider Dashboard" links={links}>
      <h1 className="font-display text-2xl font-semibold text-ink">Booking Requests</h1>

      {loading ? (
        <Loader />
      ) : bookings.length === 0 ? (
        <p className="mt-6 text-ink/60">No bookings yet.</p>
      ) : (
        <div className="mt-6 flex flex-col gap-3">
          {bookings.map((b) => (
            <div key={b._id} className="card flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-ink">{b.parent?.fullName} — {b.center?.centerName}</p>
                <p className="text-xs text-ink/50">
                  {b.bookingType} · {new Date(b.startDate).toLocaleDateString()} - {new Date(b.endDate).toLocaleDateString()} · ₹{b.amount}
                </p>
                <p className="text-xs text-ink/50">{b.parent?.email} · {b.parent?.phone}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-sky-light px-3 py-1 text-xs font-semibold capitalize text-sky-dark">{b.status}</span>
                {b.status === "pending" && (
                  <>
                    <button onClick={() => updateStatus(b._id, "confirmed")} className="btn-primary !py-1.5 !px-4 text-xs">Accept</button>
                    <button onClick={() => updateStatus(b._id, "rejected")} className="btn-secondary !py-1.5 !px-4 text-xs">Reject</button>
                  </>
                )}
                {b.status === "confirmed" && (
                  <button onClick={() => updateStatus(b._id, "completed")} className="btn-secondary !py-1.5 !px-4 text-xs">Mark Completed</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
