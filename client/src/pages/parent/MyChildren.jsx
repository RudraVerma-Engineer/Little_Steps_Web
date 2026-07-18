import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";
import Loader from "../../components/Loader";
import { FiPlus, FiTrash2 } from "react-icons/fi";

const links = [
  { to: "/parent/dashboard", label: "Overview" },
  { to: "/parent/bookings", label: "My Bookings" },
  { to: "/parent/children", label: "My Children" },
  { to: "/parent/profile", label: "Profile" },
];

export default function MyChildren() {
  const [children, setChildren] = useState([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState({ name: "", age: "", gender: "other", allergies: "" });
  const [showForm, setShowForm] = useState(false);

  const load = () => {
    setLoading(true);
    api.get("/children").then((res) => setChildren(res.data.children)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    await api.post("/children", form);
    setForm({ name: "", age: "", gender: "other", allergies: "" });
    setShowForm(false);
    load();
  };

  const handleDelete = async (id) => {
    await api.delete(`/children/${id}`);
    load();
  };

  return (
    <DashboardLayout title="Parent Dashboard" links={links}>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-ink">My Children</h1>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary !py-2 text-sm">
          <FiPlus /> Add Child
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleAdd} className="card mt-4 grid grid-cols-1 gap-3 p-4 sm:grid-cols-2">
          <input required placeholder="Name" className="input-field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input required type="number" placeholder="Age" className="input-field" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} />
          <select className="input-field" value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
          <input placeholder="Allergies (optional)" className="input-field" value={form.allergies} onChange={(e) => setForm({ ...form, allergies: e.target.value })} />
          <button className="btn-primary sm:col-span-2">Save Child</button>
        </form>
      )}

      {loading ? (
        <Loader />
      ) : children.length === 0 ? (
        <p className="mt-6 text-ink/60">No children added yet.</p>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {children.map((c) => (
            <div key={c._id} className="card flex items-center justify-between p-4">
              <div>
                <p className="font-semibold text-ink">{c.name}</p>
                <p className="text-xs text-ink/50">{c.age} yrs · {c.gender}</p>
                {c.allergies && <p className="text-xs text-apricot-dark">Allergies: {c.allergies}</p>}
              </div>
              <button onClick={() => handleDelete(c._id)} className="text-red-400 hover:text-red-600">
                <FiTrash2 />
              </button>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
