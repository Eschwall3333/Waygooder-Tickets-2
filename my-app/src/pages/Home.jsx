import React, { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { EVENTS } from "../data.js";
import FilterPanel from "../components/FilterPanel.jsx";
import EventCard from "../components/EventCard.jsx";

export default function Home() {
  const [sp] = useSearchParams();

  const q = (sp.get("q") ?? "").trim().toLowerCase();
  const city = (sp.get("city") ?? "Atlanta").trim().toLowerCase();
  const featured = sp.get("featured") === "1";
  const verified = sp.get("verified") === "1";
  const max = Number(sp.get("max") ?? 150);

  const filtered = useMemo(() => {
    return EVENTS.filter((e) => {
      const matchesQuery =
        !q ||
        e.title.toLowerCase().includes(q) ||
        e.artist.toLowerCase().includes(q) ||
        e.venue.toLowerCase().includes(q);

      const matchesCity = !city || e.city.toLowerCase().includes(city);
      const isFeatured = !featured || e.badges.includes("Featured");
      const isVerified = !verified || e.badges.includes("Verified");
      const underMax = e.priceFrom <= max;

      return matchesQuery && matchesCity && isFeatured && isVerified && underMax;
    });
  }, [q, city, featured, verified, max]);

  return (
    <div className="homeGrid">
      {/* Desktop sidebar */}
      <aside className="panel panel--filters sidebarOnly">
        <FilterPanel />
      </aside>

      <section className="panel panel--results">
        <div className="panel__hd">
          <div>
            <h2>Events</h2>
            <div className="muted">{filtered.length} results</div>
          </div>
          <div className="panel__actions">
            <button className="btn btn--ghost">This Week</button>
            <button className="btn btn--ghost">Near Me</button>
            <button className="btn btn--primary">Browse All</button>
          </div>
        </div>

        <div className="grid">
          {filtered.map((e) => (
            <EventCard key={e.id} e={e} />
          ))}
        </div>
      </section>
    </div>
  );
}
