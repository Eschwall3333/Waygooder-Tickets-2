import React, { useEffect, useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom"; // Import hook
import FilterPanel from "./FilterPanel.jsx";

export default function Layout() {
  // ✅ GOOD: Hook is called INSIDE the component function
  const location = useLocation();
  
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Close drawer when route changes
  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  // Lock body scroll when drawer is open
  useEffect(() => {
    if (!drawerOpen) return;
    const originalStyle = window.getComputedStyle(document.body).overflow;
    document.body.style.overflow = "hidden";
    return () => (document.body.style.overflow = originalStyle);
  }, [drawerOpen]);

  return (
    <div className="app">
      <header className="topbar">
        <div className="container topbar__inner">
          <Link to="/" className="logo">
            <span className="logo__mark">🎫</span>
            <span className="logo__text">StagePass</span>
          </Link>

          <nav className="nav">
            <Link className="nav__link" to="/">Discover</Link>
            <a className="nav__link" href="#">Venues</a>
            <a className="nav__link" href="#">Help</a>
          </nav>

          <div className="rightActions">
            <button 
              className="btn btn--ghost btn--filters" 
              onClick={() => setDrawerOpen(true)}
            >
              Filters
            </button>
            <button className="btn btn--ghost hideSm">Sign in</button>
            <button className="btn btn--primary hideSm">Create account</button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div className={`drawer ${drawerOpen ? "drawer--open" : ""}`}>
        <div className="drawer__scrim" onClick={() => setDrawerOpen(false)} />
        <div className="drawer__panel">
          <div className="drawer__hd">
            <div className="drawer__title">Filters</div>
            <button className="iconBtn" onClick={() => setDrawerOpen(false)}>✕</button>
          </div>
          <div className="drawer__body">
            <FilterPanel variant="drawer" />
          </div>
        </div>
      </div>

      <main className="container page">
        <Outlet />
      </main>

      <footer className="footer">
        <div className="container footer__inner">
          <div className="brand">
            <span className="brand__mark">🎟️</span>
            <div>
              <div className="brand__name">StagePass</div>
              <div className="muted">UI shell for a ticketing app</div>
            </div>
          </div>
          <div className="footer__links muted">
            <span>Terms</span>
            <span>Privacy</span>
            <span>Support</span>
          </div>
        </div>
      </footer>
    </div>
  );
}