import { Link, useLocation } from "react-router-dom";

export default function DashboardLayout({ title, links, children }) {
  const location = useLocation();

  return (
    <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-8 md:flex-row">
      <aside className="card h-fit w-full shrink-0 p-4 md:w-56">
        <h2 className="mb-4 px-2 font-display text-lg font-semibold text-moss-dark">{title}</h2>
        <nav className="flex flex-col gap-1">
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`rounded-xl px-3 py-2 text-sm font-medium transition ${
                location.pathname === link.to
                  ? "bg-sky-light text-sky-dark"
                  : "text-ink/70 hover:bg-cream"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1">{children}</main>
    </div>
  );
}
