import { useEffect, useState } from "react";
import api from "../services/api";
import Loader from "../components/Loader";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = () => {
    setLoading(true);
    api.get("/notifications").then((res) => setNotifications(res.data.notifications)).finally(() => setLoading(false));
  };

  useEffect(load, []);

  const markAllRead = async () => {
    await api.put("/notifications/read-all");
    load();
  };

  if (loading) return <Loader />;

  return (
    <div className="mx-auto max-w-2xl px-5 py-10">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-semibold text-ink">Notifications</h1>
        <button onClick={markAllRead} className="text-sm font-semibold text-sky hover:underline">
          Mark all as read
        </button>
      </div>

      {notifications.length === 0 ? (
        <p className="mt-6 text-ink/60">No notifications yet.</p>
      ) : (
        <div className="mt-6 flex flex-col gap-3">
          {notifications.map((n) => (
            <div key={n._id} className={`card p-4 ${!n.read ? "border-sky/40 bg-sky-light/40" : ""}`}>
              <p className="font-semibold text-ink">{n.title}</p>
              <p className="text-sm text-ink/70">{n.message}</p>
              <p className="mt-1 text-xs text-ink/40">{new Date(n.createdAt).toLocaleString()}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
