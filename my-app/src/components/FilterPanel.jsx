import React from "react";
import { useLocation, useSearchParams } from "react-router-dom";

export default function FilterPanel({ variant = "sidebar" }) {
  const location = useLocation();
  const [sp, setSp] = useSearchParams();

  // Only meaningful on Home, but harmless elsewhere
  const q = sp.get("q") ?? "";
  const city = sp.get("city") ?? "Atlanta";
  const featured = sp.get("featured") === "1";
  const verified = sp.get("verified") === "1";
  const max = Number(sp.get("max") ?? 150);

  const setParam = (key, value) => {
    const next = new URLSearchParams(sp);
    if (value === "" || value == null) next.delete(key);
    else next.set(key, value);
    setSp(next, { replace: true });
  };

  const reset = () => {
    const next = new URLSearchParams(sp);
    ["q", "city", "featured", "verified", "max"].forEach((k) => next.delete(k));
    setSp(next, { replace: true });
  };

  const isHome = location.pathname === "/";

  return (
    <div className={`filters ${variant === "drawer" ? "filters--drawer" : ""} ${!isHome ? "filters--disabled" : ""}`}>
      <div className="panel__hd">
        <div>
          <h2>Filters</h2>
          <div className="muted">Refines results on Home</div>
        </div>
        <button className="btn btn--ghost" onClick={reset} type="button" disabled={!isHome}>
          Reset
        </button>
      </div>

      <div className="field">
        <label className="label">Search</label>
        <input
          className="input input--solid"
          value={q}
          onChange={(e) => setParam("q", e.target.value)}
          placeholder="Artists, venues, events"
          disabled={!isHome}
        />
      </div>

      <div className="field">
        <label className="label">City</label>
        <input
          className="input input--solid"
          value={city}
          onChange={(e) => setParam("city", e.target.value)}
          placeholder="e.g. Atlanta"
          disabled={!isHome}
        />
      </div>

      <div className="field">
        <label className="label">Quick toggles</label>
        <div className="toggles">
          <label className="toggle">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setParam("featured", e.target.checked ? "1" : "")}
              disabled={!isHome}
            />
            <span>Featured</span>
          </label>
          <label className="toggle">
            <input
              type="checkbox"
              checked={verified}
              onChange={(e) => setParam("verified", e.target.checked ? "1" : "")}
              disabled={!isHome}
            />
            <span>Verified</span>
          </label>
        </div>
      </div>

      <div className="field">
        <label className="label">
          Max price <span className="muted">(${Math.round(max)})</span>
        </label>
        <input
          className="range"
          type="range"
          min={10}
          max={250}
          value={max}
          onChange={(e) => setParam("max", String(Number(e.target.value)))}
          disabled={!isHome}
        />
        <div className="rangeMeta">
          <span className="muted">$10</span>
          <span className="muted">$250</span>
        </div>
      </div>

      {!isHome && (
        <div className="callout">
          <div className="callout__title">Note</div>
          <div className="callout__text">Filters apply on the Home page only.</div>
        </div>
      )}
    </div>
  );
}
