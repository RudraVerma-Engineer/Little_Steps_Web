import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiSearch, FiMapPin, FiShield, FiHeart, FiClock } from "react-icons/fi";

export default function Home() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(query ? `/search?q=${encodeURIComponent(query)}` : "/search");
  };

  return (
    <div>
      {/* Hero: the search itself is the signature element */}
      <section className="relative overflow-hidden bg-moss-light">
        <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-apricot-light blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 h-72 w-72 rounded-full bg-sky-light blur-3xl" />

        <div className="relative mx-auto max-w-5xl px-5 py-20 text-center">
          <p className="mb-3 inline-block rounded-full bg-white px-4 py-1 text-xs font-semibold tracking-wide text-moss-dark">
            VERIFIED CENTERS · REAL AVAILABILITY · BOOK IN MINUTES
          </p>
          <h1 className="mx-auto max-w-3xl font-display text-4xl font-bold leading-tight text-ink md:text-5xl">
            Find a daycare your family trusts, before the day even starts.
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-ink/70">
            Search verified centers near you, compare pricing and openings, and book a spot — hourly,
            daily, or monthly.
          </p>

          <form
            onSubmit={handleSearch}
            className="mx-auto mt-8 flex max-w-xl items-center gap-2 rounded-full bg-white p-2 shadow-md"
          >
            <FiMapPin className="ml-3 shrink-0 text-ink/40" size={20} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by area, city, or center name"
              className="w-full bg-transparent px-2 py-2 text-sm outline-none"
            />
            <button type="submit" className="btn-primary shrink-0 !py-2.5">
              <FiSearch /> Search
            </button>
          </form>

          <div className="mt-10 grid grid-cols-1 gap-4 text-left sm:grid-cols-3">
            <div className="card flex items-start gap-3 p-4">
              <FiShield className="mt-1 shrink-0 text-moss-dark" size={22} />
              <div>
                <p className="font-semibold text-ink">Verified providers</p>
                <p className="text-sm text-ink/60">Every center is background-checked before it goes live.</p>
              </div>
            </div>
            <div className="card flex items-start gap-3 p-4">
              <FiClock className="mt-1 shrink-0 text-sky-dark" size={22} />
              <div>
                <p className="font-semibold text-ink">Real-time openings</p>
                <p className="text-sm text-ink/60">See available capacity before you book, not after.</p>
              </div>
            </div>
            <div className="card flex items-start gap-3 p-4">
              <FiHeart className="mt-1 shrink-0 text-apricot-dark" size={22} />
              <div>
                <p className="font-semibold text-ink">Built for parents</p>
                <p className="text-sm text-ink/60">Manage children, bookings, and reviews in one place.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16 text-center">
        <h2 className="font-display text-2xl font-semibold text-ink">Are you a daycare provider?</h2>
        <p className="mx-auto mt-2 max-w-lg text-ink/60">
          List your center on Little Steps, manage bookings, and reach families searching for care nearby.
        </p>
        <a href="/register" className="btn-apricot mt-6 inline-flex">
          List Your Center
        </a>
      </section>
    </div>
  );
}
