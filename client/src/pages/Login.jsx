import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";
import { setCredentials } from "../redux/authSlice";

const roleHome = {
  parent: "/parent/dashboard",
  provider: "/provider/dashboard",
  admin: "/admin/dashboard",
};

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { data } = await api.post("/auth/login", form);
      dispatch(setCredentials({ user: data.user, token: data.token }));
      navigate(roleHome[data.user.role] || "/");
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-5 py-16">
      <h1 className="font-display text-3xl font-semibold text-ink">Welcome back</h1>
      <p className="mt-1 text-ink/60">Log in to manage bookings and centers.</p>

      <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
        {error && <p className="rounded-xl bg-apricot-light px-4 py-2 text-sm text-apricot-dark">{error}</p>}
        <input
          type="email"
          required
          placeholder="Email address"
          className="input-field"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <input
          type="password"
          required
          placeholder="Password"
          className="input-field"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <button className="btn-primary" disabled={loading}>
          {loading ? "Logging in..." : "Log In"}
        </button>
      </form>

      <p className="mt-6 text-sm text-ink/60">
        Don't have an account?{" "}
        <Link to="/register" className="font-semibold text-sky hover:underline">
          Sign up
        </Link>
      </p>

      <div className="mt-8 rounded-xl bg-sky-light p-4 text-xs text-ink/60">
        Demo accounts (after running <code>npm run seed</code>): admin@littlesteps.com,
        provider@littlesteps.com, parent@littlesteps.com — password: password123
      </div>
    </div>
  );
}
