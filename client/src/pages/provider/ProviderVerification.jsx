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

const statusColor = {
  pending: "bg-apricot-light text-apricot-dark",
  approved: "bg-moss-light text-moss-dark",
  rejected: "bg-red-100 text-red-600",
};

export default function ProviderVerification() {
  const [provider, setProvider] = useState(null);
  const [loading, setLoading] = useState(true);
  const [files, setFiles] = useState(null);
  const [message, setMessage] = useState("");

  const load = () => {
    setLoading(true);
    api.get("/providers/me").then((res) => setProvider(res.data.provider)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!files) return;
    const formData = new FormData();
    Array.from(files).forEach((f) => formData.append("documents", f));
    await api.post("/providers/verification-docs", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    setMessage("Documents submitted for review.");
    setFiles(null);
    load();
  };

  if (loading) return <Loader />;

  return (
    <DashboardLayout title="Provider Dashboard" links={links}>
      <h1 className="font-display text-2xl font-semibold text-ink">Verification Status</h1>

      <div className="card mt-4 p-5">
        <span className={`inline-block rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusColor[provider?.verificationStatus]}`}>
          {provider?.verificationStatus}
        </span>
        {provider?.verificationNote && (
          <p className="mt-2 text-sm text-ink/60">Admin note: {provider.verificationNote}</p>
        )}
        <p className="mt-2 text-sm text-ink/60">License number: {provider?.licenseNumber}</p>

        {provider?.verificationDocuments?.length > 0 && (
          <div className="mt-3">
            <p className="text-sm font-semibold text-ink">Submitted documents</p>
            <ul className="mt-1 list-disc pl-5 text-sm text-sky">
              {provider.verificationDocuments.map((d, i) => (
                <li key={i}>{d.split("/").pop()}</li>
              ))}
            </ul>
          </div>
        )}
      </div>

      <form onSubmit={handleUpload} className="card mt-6 flex flex-col gap-3 p-5">
        <h2 className="font-semibold text-ink">Upload license / ID documents</h2>
        {message && <p className="text-sm text-moss-dark">{message}</p>}
        <input type="file" multiple accept="image/*,.pdf" onChange={(e) => setFiles(e.target.files)} className="text-sm" />
        <button className="btn-primary self-start">Submit for Review</button>
      </form>
    </DashboardLayout>
  );
}
