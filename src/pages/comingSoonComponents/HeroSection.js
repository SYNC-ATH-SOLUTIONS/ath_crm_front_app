import React from "react";
import CountdownTimer from "./CountdownTimer";

const HeroSection = ({ onOpenDemoModal }) => {
  return (
    <section className="csn-hero" aria-label="Hero section">
      {/* Top announcement pill */}
      <div className="csn-announce-pill">
        <span className="csn-announce-badge">🚀 Coming Soon</span>
        <span className="csn-announce-text">One App · One Team · One Platform</span>
      </div>

      {/* Hero heading */}
      <h1 className="csn-hero-title">
        The Business Platform<br />
        Built for{" "}
        <span className="csn-gradient-text">African Teams</span>
      </h1>

      <p className="csn-hero-desc">
        ATH APPS brings your contacts, deals, tasks, and team communication into one beautifully connected platform. We're launching soon — be the first to experience it.
      </p>

      {/* CTAs */}
      <div className="csn-hero-ctas">
        <button
          type="button"
          id="btn-book-demo"
          className="csn-btn-primary"
          onClick={onOpenDemoModal}
        >
          <i className="bi bi-calendar-event-fill" aria-hidden="true" />
          <span>Book ATH APPS Demo Session</span>
        </button>

        <a
          id="btn-try-syncbot"
          href="https://www.syncbotapp.com"
          target="_blank"
          rel="noopener noreferrer"
          className="csn-btn-ghost"
        >
          <i className="bi bi-robot" aria-hidden="true" />
          <span>Try Sync Bot</span>
          <i className="bi bi-arrow-up-right" aria-hidden="true" />
        </a>
      </div>

      {/* Countdown Timer */}
      <CountdownTimer />

      {/* Product Image Mockup */}
      <div className="csn-mockup-wrap">
        <div className="csn-mockup-glow" aria-hidden="true" />

        <div className="csn-mockup-window">
          {/* Browser chrome */}
          <div className="csn-mockup-chrome">
            <div className="csn-chrome-dots">
              <span className="csn-dot csn-dot--red" />
              <span className="csn-dot csn-dot--yellow" />
              <span className="csn-dot csn-dot--green" />
            </div>
            <div className="csn-chrome-bar">
              <i className="bi bi-lock-fill" style={{ fontSize: "0.7rem", opacity: 0.6 }} />
              <span>app.advancetechhub.com</span>
            </div>
            <div className="csn-chrome-actions">
              <i className="bi bi-star-fill" style={{ color: "var(--ath-gold)" }} />
            </div>
          </div>

          {/* App screenshot */}
          <div className="csn-mockup-body">
            <img
              src="/assets/img/dots-crm-tool.png"
              alt="ATH APPS platform preview"
              className="csn-mockup-img"
              loading="lazy"
            />
          </div>
        </div>

        {/* Floating badges */}
        <div className="csn-float-badge csn-float-badge--left" aria-hidden="true">
          <div className="csn-float-icon">
            <i className="bi bi-people-fill" />
          </div>
          <div className="csn-float-text">
            <div className="csn-float-label">Contacts</div>
            <div className="csn-float-value">All synced ✓</div>
          </div>
        </div>

        <div className="csn-float-badge csn-float-badge--right" aria-hidden="true">
          <div className="csn-float-icon csn-float-icon--green">
            <i className="bi bi-whatsapp" />
          </div>
          <div className="csn-float-text">
            <div className="csn-float-label">Sync Bot</div>
            <div className="csn-float-value">Online • Active</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
