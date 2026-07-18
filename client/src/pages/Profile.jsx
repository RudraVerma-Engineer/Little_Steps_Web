import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateUser } from "../redux/authSlice";
import DashboardLayout from "../layouts/DashboardLayout";
import api from "../services/api";

const linksByRole = {
  parent: [
    { to: "/parent/dashboard", label: "Overview" },
    { to: "/parent/bookings", label: "My Bookings" },
    { to: "/parent/children", label: "My Children" },
    { to: "/parent/profile", label: "Profile" },
  ],
  provider: [
    { to: "/provider/dashboard", label: "Overview" },
    { to: "/provider/centers", label: "My Centers" },
    { to: "/provider/bookings", label: "Bookings" },
    { to: "/provider/verification", label: "Verification" },
    { to: "/provider/profile", label: "Profile" },
  ],
  admin: [
    { to: "/admin/dashboard", label: "Overview" },
    { to: "/admin/providers", label: "Providers" },
    { to: "/admin/users", label: "Users" },
    { to: "/admin/centers", label: "Centers" },
    { to: "/admin/bookings", label: "Bookings" },
  ],
};

export default function Profile() {
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const [form, setForm] = useState({ fullName: user?.fullName || "", phone: user?.phone || "", address: user?.address || "" });
  const [passwords, setPasswords] = useState({ currentPassword: "", newPassword: "" });
  const [message, setMessage] = useState("");

  const handleSave = async (e) => {
    e.preventDefault();
    const { data } = await api.put("/users/profile", form);
    dispatch(updateUser(data.user));
    setMessage("Profile updated.");
  };

  const handlePassword = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      await api.put("/users/change-password", passwords);
      setPasswords({ currentPassword: "", newPassword: "" });
      setMessage("Password changed successfully.");
    } catch (err) {
      setMessage(err.response?.data?.message || "Failed to change password");
    }
  };

  return (
    <DashboardLayout title={`${user?.role} Dashboard`} links={linksByRole[user?.role] || []}>
      <h1 className="font-display text-2xl font-semibold text-ink">Profile Settings</h1>
      {message && <p className="mt-3 rounded-xl bg-moss-light px-4 py-2 text-sm text-moss-dark">{message}</p>}

      <form onSubmit={handleSave} className="card mt-6 flex flex-col gap-3 p-5">
        <h2 className="font-semibold text-ink">Basic Information</h2>
        <input className="input-field" value={form.fullName} onChange={(e) => setForm({ ...form, fullName: e.target.value })} placeholder="Full name" />
        <input className="input-field" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone" />
        <input className="input-field" value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} placeholder="Address" />
        <button className="btn-primary self-start">Save Changes</button>
      </form>

      <form onSubmit={handlePassword} className="card mt-6 flex flex-col gap-3 p-5">
        <h2 className="font-semibold text-ink">Change Password</h2>
        <input type="password" required className="input-field" placeholder="Current password" value={passwords.currentPassword} onChange={(e) => setPasswords({ ...passwords, currentPassword: e.target.value })} />
        <input type="password" required minLength={6} className="input-field" placeholder="New password" value={passwords.newPassword} onChange={(e) => setPasswords({ ...passwords, newPassword: e.target.value })} />
        <button className="btn-secondary self-start">Update Password</button>
      </form>
    </DashboardLayout>
  );
}
