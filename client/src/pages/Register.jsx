import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import { setCredentials } from "../redux/authSlice";

export default function Register() {
  const [role, setRole] = useState("parent");
  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    ownerName: "",
    licenseNumber: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/auth/register", { ...form, role });
      dispatch(setCredentials({ user: data.user, token: data.token }));
      navigate(role === "provider" ? "/provider/dashboard" : "/parent/dashboard");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-5 py-16">
      <h1 className="font-display text-3xl font-semibold text-ink">Create your account</h1>
      <p className="mt-1 text-ink/60">Join Little Steps as a parent or a daycare provider.</p>

      <div className="mt-6 flex rounded-full bg-white p-1 shadow-sm">
        {["parent", "provider"].map((r) => (
          <button
            key={r}
            type="button"
            onClick={() => setRole(r)}
            className={`flex-1 rounded-full py-2 text-sm font-semibold capitalize transition ${
              role === r ? "bg-sky text-white" : "text-ink/60"
            }`}
          >
            {r}
          </button>
        ))}
      </div>

      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        {error && <p className="rounded-xl bg-apricot-light px-4 py-2 text-sm text-apricot-dark">{error}</p>}
        <input
          required
          placeholder="Full name"
          className="input-field"
          value={form.fullName}
          onChange={(e) => setForm({ ...form, fullName: e.target.value })}
        />
        <input
          type="email"
          required
          placeholder="Email address"
          className="input-field"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          required
          placeholder="Phone number"
          className="input-field"
          value={form.phone}
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <input
          type="password"
          required
          minLength={6}
          placeholder="Password"
          className="input-field"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />

        {role === "provider" && (
          <>
            <input
              required
              placeholder="Owner / manager name"
              className="input-field"
              value={form.ownerName}
              onChange={(e) => setForm({ ...form, ownerName: e.target.value })}
            />
            <input
              required
              placeholder="License number"
              className="input-field"
              value={form.licenseNumber}
              onChange={(e) => setForm({ ...form, licenseNumber: e.target.value })}
            />
            <p className="text-xs text-ink/50">
              Your center listing will unlock once an admin verifies your license.
            </p>
          </>
        )}

        <button className="btn-primary" disabled={loading}>
          {loading ? "Creating account..." : "Create Account"}
        </button>
      </form>

      <p className="mt-6 text-sm text-ink/60">
        Already have an account?{" "}
        <Link to="/login" className="font-semibold text-sky hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
