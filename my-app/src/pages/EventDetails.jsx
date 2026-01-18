import React, { useMemo, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { EVENTS, SECTIONS } from "../data.js";

export default function EventDetails() {
  const { eventId } = useParams();
  const nav = useNavigate();
  const event = useMemo(() => EVENTS.find((e) => e.id === eventId), [eventId]);

  const [qtyBySection, setQtyBySection] = useState({ s1: 2, s2: 0, s3: 0 });

  const subtotal = useMemo(() => {
    let sum = 0;
    for (const s of SECTIONS) sum += (qtyBySection[s.id] || 0) * s.min;
    return sum;
  }, [qtyBySection]);

  const fees = useMemo(() => {
    let sum = 0;
    for (const s of SECTIONS) sum += (qtyBySection[s.id] || 0) * s.fees;
    return sum;
  }, [qtyBySection]);

  if (!event) {
    return (
      <div className="panel pad">
        <h2>Event not found</h2>
        <p className="muted">That event doesn’t exist in the mock data.</p>
        <Link className="btn btn--primary" to="/">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="detailsGrid">
      <section className="panel">
        <div className="detailsHero" style={{ backgroundImage: `url(${event.image})` }}>
          <div className="detailsHero__overlay" />
          <div className="detailsHero__content">
            <Link to="/" className="btn btn--ghost">
              ← Back
            </Link>
            <div className="detailsHero__title">
              <h1>{event.title}</h1>
              <div className="muted">{event.artist}</div>
            </div>
            <div className="detailsHero__meta muted">
              {event.venue} • {event.city} • {event.date} • {event.time}
            </div>
          </div>
        </div>

        <div className="pad">
          <h2>About</h2>
          <p className="muted">
            This is a layout-only event page. Next step would be pulling event inventory,
            seat maps, and fees from your backend.
          </p>

          <div className="divider" />

          <h2>Lineup</h2>
          <div className="pillRow">
            <span className="pillTag">Doors: 7:00 PM</span>
            <span className="pillTag">Opener: 7:45 PM</span>
            <span className="pillTag">Headliner: 8:30 PM</span>
          </div>
        </div>
      </section>

      <aside className="panel">
        <div className="panel__hd">
          <div>
            <h2>Select tickets</h2>
            <div className="muted">Mock pricing</div>
          </div>
        </div>

        <div className="sectionList padTop">
          {SECTIONS.map((s) => (
            <div key={s.id} className="sectionRow">
              <div className="sectionRow__left">
                <div className="sectionRow__name">{s.name}</div>
                <div className="muted">{s.desc}</div>
              </div>

              <div className="sectionRow__right">
                <div className="muted">${Math.round(s.min)} ea</div>
                <select
                  className="select select--small"
                  value={qtyBySection[s.id] ?? 0}
                  onChange={(e) =>
                    setQtyBySection((prev) => ({
                      ...prev,
                      [s.id]: Number(e.target.value),
                    }))
                  }
                >
                  {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          ))}
        </div>

        <div className="divider" />

        <div className="totals pad">
          <div className="totals__row">
            <span className="muted">Subtotal</span>
            <span>${Math.round(subtotal)}</span>
          </div>
          <div className="totals__row">
            <span className="muted">Estimated fees</span>
            <span>${Math.round(fees)}</span>
          </div>
          <div className="totals__row totals__row--total">
            <span>Total</span>
            <span>${Math.round(subtotal + fees)}</span>
          </div>
        </div>

        <button
          className="btn btn--primary btn--full"
          onClick={() => nav(`/checkout/${event.id}`)}
          type="button"
        >
          Continue to Checkout
        </button>

        <div className="fineprint muted">
          Checkout is a shell page for layout only.
        </div>
      </aside>
    </div>
  );
}
