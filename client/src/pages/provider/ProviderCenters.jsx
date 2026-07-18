import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";
import Loader from "../../components/Loader";
import { FiPlus } from "react-icons/fi";

const links = [
  { to: "/provider/dashboard", label: "Overview" },
  { to: "/provider/centers", label: "My Centers" },
  { to: "/provider/bookings", label: "Bookings" },
  { to: "/provider/verification", label: "Verification" },
  { to: "/provider/profile", label: "Profile" },
];

const emptyForm = {
  centerName: "",
  description: "",
  address: "",
  capacity: "",
  ageGroups: "",
  facilities: "",
  hourly: "",
  daily: "",
  monthly: "",
};

export default function ProviderCenters() {
  const [centers, setCenters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  const load = () => {
    setLoading(true);
    api.get("/centers/mine").then((res) => setCenters(res.data.centers)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/centers", {
        centerName: form.centerName,
        description: form.description,
        address: form.address,
        capacity: form.capacity,
        ageGroups: JSON.stringify(form.ageGroups.split(",").map((s) => s.trim()).filter(Boolean)),
        facilities: JSON.stringify(form.facilities.split(",").map((s) => s.trim()).filter(Boolean)),
        pricing: { hourly: form.hourly, daily: form.daily, monthly: form.monthly },
      });
      setForm(emptyForm);
      setShowForm(false);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create center");
    }
  };

  return (
    <DashboardLayout title="Provider Dashboard" links={links}>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-ink">My Centers</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary !py-2 text-sm">
          <FiPlus /> New Center
        </button>
      </div>

      {error && <p className="mt-3 rounded-xl bg-apricot-light px-4 py-2 text-sm text-apricot-dark">{error}</p>}

      {showForm && (
        <form onSubmit={handleCreate} className="card mt-4 grid grid-cols-1 gap-3 p-4 sm:grid-cols-2">
          <input required placeholder="Center name" className="input-field sm:col-span-2" value={form.centerName} onChange={(e) => setForm({ ...form, centerName: e.target.value })} />
          <textarea placeholder="Description" className="input-field sm:col-span-2" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <input required placeholder="Address" className="input-field sm:col-span-2" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} />
          <input required type="number" placeholder="Total capacity" className="input-field" value={form.capacity} onChange={(e) => setForm({ ...form, capacity: e.target.value })} />
          <input placeholder="Age groups (comma separated e.g. 0-1,1-3)" className="input-field" value={form.ageGroups} onChange={(e) => setForm({ ...form, ageGroups: e.target.value })} />
          <input placeholder="Facilities (comma separated)" className="input-field sm:col-span-2" value={form.facilities} onChange={(e) => setForm({ ...form, facilities: e.target.value })} />
          <input required type="number" placeholder="Hourly price" className="input-field" value={form.hourly} onChange={(e) => setForm({ ...form, hourly: e.target.value })} />
          <input required type="number" placeholder="Daily price" className="input-field" value={form.daily} onChange={(e) => setForm({ ...form, daily: e.target.value })} />
          <input required type="number" placeholder="Monthly price" className="input-field" value={form.monthly} onChange={(e) => setForm({ ...form, monthly: e.target.value })} />
          <button className="btn-primary sm:col-span-2">Create Center</button>
        </form>
      )}

      {loading ? (
        <Loader />
      ) : centers.length === 0 ? (
        <p className="mt-6 text-ink/60">No centers yet. Create your first one above.</p>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {centers.map((c) => (
            <div key={c._id} className="card p-4">
              <p className="font-semibold text-ink">{c.centerName}</p>
              <p className="text-xs text-ink/50">{c.address}</p>
              <p className="mt-2 text-sm text-ink/70">
                {c.availableCapacity}/{c.capacity} spots · ₹{c.pricing?.monthly}/mo
              </p>
              <span className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-semibold ${c.isActive ? "bg-moss-light text-moss-dark" : "bg-ink/10 text-ink/50"}`}>
                {c.isActive ? "Active" : "Inactive"}
              </span>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
