import { Link } from "react-router-dom";
import { FiMapPin, FiStar, FiUsers } from "react-icons/fi";

export default function CenterCard({ center }) {
  const photo = center.photos?.[0]
    ? `${import.meta.env.VITE_API_URL?.replace("/api", "") || "http://localhost:5000"}${center.photos[0]}`
    : null;

  return (
    <Link to={`/centers/${center._id}`} className="card group flex flex-col overflow-hidden transition hover:shadow-lg">
      <div className="h-40 w-full overflow-hidden bg-sky-light">
        {photo ? (
          <img src={photo} alt={center.centerName} className="h-full w-full object-cover transition group-hover:scale-105" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-4xl">🏫</div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="font-display text-lg font-semibold text-ink">{center.centerName}</h3>
        <p className="flex items-center gap-1 text-sm text-ink/60">
          <FiMapPin /> {center.address}
        </p>
        <div className="flex items-center justify-between text-sm">
          <span className="flex items-center gap-1 text-apricot-dark">
            <FiStar className="fill-apricot text-apricot" /> {center.rating || "New"} {center.reviewCount ? `(${center.reviewCount})` : ""}
          </span>
          <span className="flex items-center gap-1 text-moss-dark">
            <FiUsers /> {center.availableCapacity} spots left
          </span>
        </div>
        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="font-display text-lg font-semibold text-sky-dark">
            ₹{center.pricing?.monthly?.toLocaleString() || 0}<span className="text-xs font-normal text-ink/50">/mo</span>
          </span>
          <span className="text-sm font-semibold text-sky group-hover:underline">View details →</span>
        </div>
      </div>
    </Link>
  );
}
