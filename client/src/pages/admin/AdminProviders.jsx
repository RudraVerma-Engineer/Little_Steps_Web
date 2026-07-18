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

export default function AdminProviders() {
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");

  const load = (status) => {
    setLoading(true);
    api.get("/admin/providers", { params: status ? { status } : {} }).then((res) => setProviders(res.data.providers)).finally(() => setLoading(false));
  };

  useEffect(() => load(filter), [filter]);

  const verify = async (id, status) => {
    const note = status === "rejected" ? window.prompt("Reason for rejection (optional)") || "" : "";
    await api.put(`/admin/providers/${id}/verify`, { status, note });
    load(filter);
  };

  return (
    <DashboardLayout title="Admin Dashboard" links={links}>
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-ink">Provider Verification</h1>
        <select className="input-field w-auto" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="">All</option>
          <option value="pending">Pending</option>
          <option value="approved">Approved</option>
          <option value="rejected">Rejected</option>
        </select>
      </div>

      {loading ? (
        <Loader />
      ) : (
        <div className="mt-6 flex flex-col gap-3">
          {providers.map((p) => (
            <div key={p._id} className="card flex flex-col gap-2 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-semibold text-ink">{p.ownerName} — {p.user?.fullName}</p>
                <p className="text-xs text-ink/50">{p.user?.email} · License: {p.licenseNumber}</p>
                <p className="text-xs text-ink/50">{p.verificationDocuments?.length || 0} document(s) submitted</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-sky-light px-3 py-1 text-xs font-semibold capitalize text-sky-dark">
                  {p.verificationStatus}
                </span>
                {p.verificationStatus !== "approved" && (
                  <button onClick={() => verify(p._id, "approved")} className="btn-primary !py-1.5 !px-4 text-xs">Approve</button>
                )}
                {p.verificationStatus !== "rejected" && (
                  <button onClick={() => verify(p._id, "rejected")} className="btn-secondary !py-1.5 !px-4 text-xs">Reject</button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
