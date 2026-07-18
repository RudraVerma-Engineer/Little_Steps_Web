import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";
import Loader from "../../components/Loader";
import { Link } from "react-router-dom";

const links = [
  { to: "/parent/dashboard", label: "Overview" },
  { to: "/parent/bookings", label: "My Bookings" },
  { to: "/parent/children", label: "My Children" },
  { to: "/parent/profile", label: "Profile" },
];

export default function ParentDashboard() {
  const { user } = useSelector((s) => s.auth);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get("/bookings/mine")
      .then((res) => setBookings(res.data.bookings))
      .finally(() => setLoading(false));
  }, []);

  const upcoming = bookings.filter((b) => ["pending", "confirmed"].includes(b.status));

  return (
    <DashboardLayout title="Parent Dashboard" links={links}>
      <h1 className="font-display text-2xl font-semibold text-ink">Welcome, {user?.fullName?.split(" ")[0]} 👋</h1>
      <p className="mt-1 text-ink/60">Here's a quick look at your bookings.</p>

      {loading ? (
        <Loader />
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="card p-5">
            <p className="text-sm text-ink/50">Total bookings</p>
            <p className="mt-1 font-display text-3xl font-semibold text-ink">{bookings.length}</p>
          </div>
          <div className="card p-5">
            <p className="text-sm text-ink/50">Upcoming / active</p>
            <p className="mt-1 font-display text-3xl font-semibold text-sky-dark">{upcoming.length}</p>
          </div>
          <div className="card p-5">
            <p className="text-sm text-ink/50">Find more centers</p>
            <Link to="/search" className="mt-2 inline-block text-sm font-semibold text-sky hover:underline">
              Search now →
            </Link>
          </div>
        </div>
      )}

      <div className="mt-8">
        <h2 className="font-semibold text-ink">Recent bookings</h2>
        <div className="mt-3 flex flex-col gap-3">
          {bookings.slice(0, 5).map((b) => (
            <div key={b._id} className="card flex items-center justify-between p-4">
              <div>
                <p className="font-semibold text-ink">{b.center?.centerName}</p>
                <p className="text-xs text-ink/50">
                  {new Date(b.startDate).toLocaleDateString()} - {new Date(b.endDate).toLocaleDateString()}
                </p>
              </div>
              <span className="rounded-full bg-sky-light px-3 py-1 text-xs font-semibold capitalize text-sky-dark">
                {b.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
