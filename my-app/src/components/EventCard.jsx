import React from "react";
import { Link } from "react-router-dom";

function Badge({ children, tone = "neutral" }) {
  return <span className={`badge badge--${tone}`}>{children}</span>;
}

export default function EventCard({ e }) {
  return (
    <Link to={`/event/${e.id}`} className="card">
      <div className="card__img" style={{ backgroundImage: `url(${e.image})` }}>
        <div className="card__badges">
          {e.badges.map((b) => (
            <Badge
              key={b}
              tone={b === "Featured" ? "brand" : b === "Verified" ? "good" : "neutral"}
            >
              {b}
            </Badge>
          ))}
        </div>
      </div>

      <div className="card__body">
        <div className="card__top">
          <div>
            <div className="card__title">{e.title}</div>
            <div className="muted">{e.artist}</div>
          </div>
          <div className="priceFrom">${Math.round(e.priceFrom)}+</div>
        </div>

        <div className="card__meta">
          <div>{e.venue}</div>
          <div className="muted">
            {e.city} • {e.date} • {e.time}
          </div>
        </div>
      </div>
    </Link>
  );
}
