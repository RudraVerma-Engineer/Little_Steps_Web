import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../redux/authSlice";
import { FiMenu, FiX, FiBell } from "react-icons/fi";
import { useState } from "react";

const roleHome = {
  parent: "/parent/dashboard",
  provider: "/provider/dashboard",
  admin: "/admin/dashboard",
};

export default function Navbar() {
  const { user } = useSelector((s) => s.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
        <Link to="/" className="flex items-center gap-2 font-display text-xl font-semibold text-moss-dark">
          <span className="text-2xl">🌱</span> Little Steps
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          <Link to="/search" className="text-sm font-medium text-ink/80 hover:text-sky">
            Find a Center
          </Link>
          {!user && (
            <>
              <Link to="/login" className="text-sm font-medium text-ink/80 hover:text-sky">
                Log In
              </Link>
              <Link to="/register" className="btn-primary !py-2 !px-5 text-sm">
                Get Started
              </Link>
            </>
          )}
          {user && (
            <>
              <Link to="/notifications" className="text-ink/70 hover:text-sky">
                <FiBell size={20} />
              </Link>
              <Link
                to={roleHome[user.role] || "/"}
                className="text-sm font-medium text-ink/80 hover:text-sky"
              >
                Dashboard
              </Link>
              <button onClick={handleLogout} className="btn-secondary !py-2 !px-5 text-sm">
                Log Out
              </button>
            </>
          )}
        </nav>

        <button className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <FiX size={24} /> : <FiMenu size={24} />}
        </button>
      </div>

      {open && (
        <div className="flex flex-col gap-3 border-t border-ink/10 px-5 py-4 md:hidden">
          <Link to="/search" onClick={() => setOpen(false)}>Find a Center</Link>
          {!user ? (
            <>
              <Link to="/login" onClick={() => setOpen(false)}>Log In</Link>
              <Link to="/register" onClick={() => setOpen(false)}>Get Started</Link>
            </>
          ) : (
            <>
              <Link to={roleHome[user.role] || "/"} onClick={() => setOpen(false)}>Dashboard</Link>
              <Link to="/notifications" onClick={() => setOpen(false)}>Notifications</Link>
              <button onClick={handleLogout} className="text-left">Log Out</button>
            </>
          )}
        </div>
      )}
    </header>
  );
}
