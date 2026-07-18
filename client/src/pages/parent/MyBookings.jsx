import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";
import Loader from "../../components/Loader";

const links = [
  { to: "/parent/dashboard", label: "Overview" },
  { to: "/parent/bookings", label: "My Bookings" },
  { to: "/parent/children", label: "My Children" },
  { to: "/parent/profile", label: "Profile" },
];

const statusColor = {
  pending: "bg-apricot-light text-apricot-dark",
  confirmed: "bg-moss-light text-moss-dark",
  rejected: "bg-red-100 text-red-600",
  cancelled: "bg-ink/10 text-ink/60",
  completed: "bg-sky-light text-sky-dark",
};

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    api.get("/bookings/mine").then((res) => setBookings(res.data.bookings)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const cancel = async (id) => {
    await api.put(`/bookings/${id}/cancel`);
    load();
  };

  return (
    <DashboardLayout title="Parent Dashboard" links={links}>
      <h1 className="font-display text-2xl font-semibold text-ink">My Bookings</h1>

      {loading ? (
        <Loader />
      ) : bookings.length === 0 ? (
        <p className="mt-6 text-ink/60">You haven't booked any centers yet.</p>
      ) : (
        <div className="mt-6 flex flex-col gap-3">
          {bookings.map((b) => (
            <div key={b._id} className="card flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-ink">{b.center?.centerName}</p>
                <p className="text-xs text-ink/50">
                  {b.bookingType} · {new Date(b.startDate).toLocaleDateString()} -{" "}
                  {new Date(b.endDate).toLocaleDateString()}
                </p>
                <p className="text-xs text-ink/50">₹{b.amount}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusColor[b.status]}`}>
                  {b.status}
                </span>
                {["pending", "confirmed"].includes(b.status) && (
                  <button onClick={() => cancel(b._id)} className="text-xs font-semibold text-red-500 hover:underline">
                    Cancel
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
