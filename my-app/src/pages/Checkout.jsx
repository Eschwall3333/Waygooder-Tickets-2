import React, { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { EVENTS } from "../data.js";

export default function Checkout() {
  const { eventId } = useParams();
  const event = useMemo(() => EVENTS.find((e) => e.id === eventId), [eventId]);

  return (
    <div className="checkoutGrid">
      <section className="panel pad">
        <h2>Checkout</h2>
        <p className="muted">
          This is a checkout shell (layout only). Add auth, payment, taxes, delivery, and confirmation later.
        </p>

        <div className="divider" />

        <div className="formGrid">
          <div className="field">
            <label className="label">Email</label>
            <input className="input input--solid" placeholder="you@email.com" />
          </div>
          <div className="field">
            <label className="label">Phone</label>
            <input className="input input--solid" placeholder="(555) 555-5555" />
          </div>

          <div className="field">
            <label className="label">Card number</label>
            <input className="input input--solid" placeholder="1234 1234 1234 1234" />
          </div>
          <div className="field fieldRow">
            <div>
              <label className="label">Expiry</label>
              <input className="input input--solid" placeholder="MM/YY" />
            </div>
            <div>
              <label className="label">CVC</label>
              <input className="input input--solid" placeholder="123" />
            </div>
          </div>
        </div>

        <button className="btn btn--primary btn--full" type="button">
          Place Order (mock)
        </button>

        <div className="fineprint muted">
          No payment processing is implemented.
        </div>
      </section>

      <aside className="panel pad">
        <div className="panel__hd" style={{ padding: 0, marginBottom: 8 }}>
          <div>
            <h2>Order summary</h2>
            <div className="muted">Mock totals</div>
          </div>
        </div>

        {event ? (
          <div className="eventMini">
            <div className="eventMini__img" style={{ backgroundImage: `url(${event.image})` }} />
            <div className="eventMini__info">
              <div className="eventMini__title">{event.title}</div>
              <div className="muted">{event.artist}</div>
              <div className="muted">
                {event.venue} • {event.date}
              </div>
            </div>
          </div>
        ) : (
          <p className="muted">Event not found.</p>
        )}

        <div className="divider" />

        <div className="totals">
          <div className="totals__row">
            <span className="muted">Tickets</span>
            <span>$—</span>
          </div>
          <div className="totals__row">
            <span className="muted">Fees</span>
            <span>$—</span>
          </div>
          <div className="totals__row totals__row--total">
            <span>Total</span>
            <span>$—</span>
          </div>
        </div>

        <div className="divider" />

        <Link className="btn btn--ghost" to={`/event/${eventId}`}>
          ← Back to Event
        </Link>
        <Link className="btn btn--ghost" to="/">
          ← Back to Home
        </Link>
      </aside>
    </div>
  );
}
