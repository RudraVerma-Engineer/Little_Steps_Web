import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import api from "../services/api";
import CenterCard from "../components/CenterCard";
import Loader from "../components/Loader";
import { FiSearch } from "react-icons/fi";

export default function Search() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [centers, setCenters] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState(searchParams.get("q") || "");
  const [ageGroup, setAgeGroup] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const fetchCenters = async (params = {}) => {
    setLoading(true);
    try {
      const { data } = await api.get("/centers", { params });
      setCenters(data.centers);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCenters({ q: searchParams.get("q") || undefined });
    // eslint-disable-next-line
  }, []);

  const handleFilter = (e) => {
    e.preventDefault();
    const params = {};
    if (q) params.q = q;
    if (ageGroup) params.ageGroup = ageGroup;
    if (maxPrice) params.maxPrice = maxPrice;
    setSearchParams(params);
    fetchCenters(params);
  };

  return (
    <div className="mx-auto max-w-6xl px-5 py-10">
      <h1 className="font-display text-3xl font-semibold text-ink">Find a daycare center</h1>

      <form onSubmit={handleFilter} className="mt-6 flex flex-wrap gap-3 rounded-2xl bg-white p-4 shadow-sm">
        <input
          className="input-field flex-1 min-w-[200px]"
          placeholder="Area, city, or center name"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <select className="input-field w-auto" value={ageGroup} onChange={(e) => setAgeGroup(e.target.value)}>
          <option value="">Any age group</option>
          <option value="0-1">0-1 years</option>
          <option value="1-3">1-3 years</option>
          <option value="3-5">3-5 years</option>
          <option value="5+">5+ years</option>
        </select>
        <input
          type="number"
          className="input-field w-auto"
          placeholder="Max monthly price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />
        <button className="btn-primary">
          <FiSearch /> Search
        </button>
      </form>

      {loading ? (
        <Loader label="Finding centers..." />
      ) : centers.length === 0 ? (
        <div className="mt-10 rounded-2xl bg-white p-10 text-center text-ink/60">
          No centers match your search yet. Try broadening your filters.
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {centers.map((c) => (
            <CenterCard key={c._id} center={c} />
          ))}
        </div>
      )}
    </div>
  );
}
