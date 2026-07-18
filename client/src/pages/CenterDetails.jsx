import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import api from "../services/api";
import Loader from "../components/Loader";
import { FiMapPin, FiStar, FiUsers, FiClock } from "react-icons/fi";

const API_ORIGIN = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace("/api", "");

export default function CenterDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useSelector((s) => s.auth);
  const [center, setCenter] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState({
    bookingType: "monthly",
    startDate: "",
    endDate: "",
    children: [],
  });
  const [message, setMessage] = useState("");

  useEffect(() => {
    const load = async () => {
      try {
        const [centerRes, reviewsRes] = await Promise.all([
          api.get(`/centers/${id}`),
          api.get(`/reviews/center/${id}`),
        ]);
        setCenter(centerRes.data.center);
        setReviews(reviewsRes.data.reviews);

        if (user?.role === "parent") {
          const childRes = await api.get("/children");
          setChildren(childRes.data.children);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
    // eslint-disable-next-line
  }, [id]);

  const handleBook = async (e) => {
    e.preventDefault();
    setMessage("");
    if (!user) return navigate("/login");
    if (user.role !== "parent") return setMessage("Only parent accounts can book centers.");

    try {
      await api.post("/bookings", {
        centerId: center._id,
        ...booking,
      });
      setMessage("Booking request sent! Track it from your dashboard.");
    } catch (err) {
      setMessage(err.response?.data?.message || "Booking failed");
    }
  };

  if (loading) return <Loader label="Loading center..." />;
  if (!center) return <p className="p-10 text-center">Center not found.</p>;

  return (
    <div className="mx-auto max-w-5xl px-5 py-10">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="h-64 w-full overflow-hidden rounded-2xl bg-sky-light">
            {center.photos?.[0] ? (
              <img src={`${API_ORIGIN}${center.photos[0]}`} alt={center.centerName} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-6xl">🏫</div>
            )}
          </div>

          <h1 className="mt-6 font-display text-3xl font-semibold text-ink">{center.centerName}</h1>
          <p className="mt-1 flex items-center gap-1 text-ink/60">
            <FiMapPin /> {center.address}
          </p>
          <div className="mt-3 flex flex-wrap gap-4 text-sm">
            <span className="flex items-center gap-1 text-apricot-dark">
              <FiStar /> {center.rating || "New"} ({center.reviewCount} reviews)
            </span>
            <span className="flex items-center gap-1 text-moss-dark">
              <FiUsers /> {center.availableCapacity}/{center.capacity} spots open
            </span>
            <span className="flex items-center gap-1 text-sky-dark">
              <FiClock /> {center.operatingHours?.open} - {center.operatingHours?.close}
            </span>
          </div>

          <p className="mt-6 text-ink/80">{center.description}</p>

          {center.facilities?.length > 0 && (
            <div className="mt-6">
              <h3 className="font-semibold text-ink">Facilities</h3>
              <div className="mt-2 flex flex-wrap gap-2">
                {center.facilities.map((f) => (
                  <span key={f} className="rounded-full bg-moss-light px-3 py-1 text-xs text-moss-dark">
                    {f}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="mt-8">
            <h3 className="font-semibold text-ink">Reviews</h3>
            {reviews.length === 0 ? (
              <p className="mt-2 text-sm text-ink/50">No reviews yet.</p>
            ) : (
              <div className="mt-3 flex flex-col gap-3">
                {reviews.map((r) => (
                  <div key={r._id} className="card p-4">
                    <div className="flex items-center justify-between">
                      <p className="font-semibold text-ink">{r.parent?.fullName}</p>
                      <span className="flex items-center gap-1 text-apricot-dark">
                        <FiStar /> {r.rating}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-ink/70">{r.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="card h-fit p-5">
          <p className="font-display text-2xl font-semibold text-sky-dark">
            ₹{center.pricing?.monthly?.toLocaleString()}<span className="text-sm font-normal text-ink/50">/month</span>
          </p>
          <p className="text-sm text-ink/50">
            ₹{center.pricing?.daily}/day · ₹{center.pricing?.hourly}/hour
          </p>

          <form onSubmit={handleBook} className="mt-5 flex flex-col gap-3">
            <select
              className="input-field"
              value={booking.bookingType}
              onChange={(e) => setBooking({ ...booking, bookingType: e.target.value })}
            >
              <option value="hourly">Hourly</option>
              <option value="daily">Daily</option>
              <option value="monthly">Monthly</option>
            </select>
            <input
              type="date"
              required
              className="input-field"
              value={booking.startDate}
              onChange={(e) => setBooking({ ...booking, startDate: e.target.value })}
            />
            <input
              type="date"
              required
              className="input-field"
              value={booking.endDate}
              onChange={(e) => setBooking({ ...booking, endDate: e.target.value })}
            />

            {user?.role === "parent" && (
              <select
                multiple
                className="input-field h-24"
                value={booking.children}
                onChange={(e) =>
                  setBooking({
                    ...booking,
                    children: Array.from(e.target.selectedOptions, (o) => o.value),
                  })
                }
              >
                {children.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name} ({c.age} yrs)
                  </option>
                ))}
              </select>
            )}

            {message && <p className="text-sm text-moss-dark">{message}</p>}

            <button className="btn-primary" disabled={center.availableCapacity <= 0}>
              {center.availableCapacity <= 0 ? "Fully booked" : "Request Booking"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
