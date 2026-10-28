import React, { useState, useEffect } from "react";

const Navbar = ({ onOpenDemoModal }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`csn-header${scrolled ? " csn-header--scrolled" : ""}`}>
      <nav className="csn-header-inner" aria-label="Main navigation">

        {/* Brand: logo image + ATH APPS gradient wordmark */}
        <a href="/" className="csn-brand" aria-label="ATH APPS Home">
          <img
            src="/assets/img/athbrand.png"
            alt="ATH APPS brand logo"
            className="csn-brand-img"
          />
          <span className="csn-brand-wordmark" aria-label="ATH APPS">
            ATH&nbsp;APPS
          </span>
        </a>

        {/* Right: status + CTA */}
        <div className="csn-header-right">
          <div className="csn-launch-pill">
            <span className="csn-pulse-dot" aria-hidden="true" />
            <span>Launching Jan 31, 2027</span>
          </div>

          <button
            type="button"
            id="nav-book-demo-btn"
            className="csn-header-btn"
            onClick={onOpenDemoModal}
          >
            <i className="bi bi-calendar2-check-fill" aria-hidden="true" />
            <span>Book Demo</span>
          </button>
        </div>

      </nav>
    </header>
  );
};

export default Navbar;
