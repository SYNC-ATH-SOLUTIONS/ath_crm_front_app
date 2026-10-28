import React, { useState } from "react";
import toast from "react-hot-toast";
import RingCountdown from "./RingCountdown";

const SOCIALS = [
  {
    platform: "LinkedIn",
    handle: "@officialathapps",
    url: "https://www.linkedin.com/company/officialathapps",
    icon: "bi-linkedin",
  },
  {
    platform: "Instagram",
    handle: "@officialathapps",
    url: "https://www.instagram.com/officialathapps",
    icon: "bi-instagram",
  },
  {
    platform: "Facebook",
    handle: "@officialathapss",
    url: "https://www.facebook.com/officialathapss",
    icon: "bi-facebook",
  },
];

const CombinedSection = ({ onOpenDemoModal }) => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubscribed(true);
      toast.success("You're on the list! We'll notify you at launch.");
      setEmail("");
    }, 1400);
  };

  return (
    <section className="csn-combined" aria-label="Coming soon hero and early access">
      <div className="csn-combined-inner">

        {/* ── LEFT COLUMN ─────────────────────────────── */}
        <div className="csn-left-col">

          {/* Announcement pill */}
          <div className="csn-announce-pill">
            <span className="csn-announce-badge">🚀 Coming Soon</span>
            <span className="csn-announce-text">One App · One Team</span>
          </div>

          {/* Headline */}
          <h1 className="csn-hero-title">
            The Business<br />
            Platform Built for{" "}
            <span className="csn-gradient-text">African&nbsp;Teams</span>
          </h1>

          <p className="csn-hero-desc">
            ATH APPS brings your contacts, deals, tasks, and team
            communication into one beautifully connected platform.
            Launching January 2027.
          </p>

          {/* CTA Buttons */}
          <div className="csn-hero-ctas">
            <button
              type="button"
              id="btn-book-demo"
              className="csn-btn-primary"
              onClick={onOpenDemoModal}
            >
              <i className="bi bi-calendar-event-fill" aria-hidden="true" />
              <span>Book ATH APPS Demo</span>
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

          {/* Divider */}
          <div className="csn-section-divider">
            <span className="csn-divider-line" />
            <span className="csn-divider-text">Get Early Access</span>
            <span className="csn-divider-line" />
          </div>

          {/* Newsletter Form */}
          {subscribed ? (
            <div className="csn-nl-success">
              <div className="csn-nl-success-icon">
                <i className="bi bi-check-circle-fill" />
              </div>
              <div>
                <p className="csn-nl-success-title">You're on the list!</p>
                <p className="csn-nl-success-text">
                  We'll notify you with priority access when ATH APPS goes live.
                </p>
              </div>
            </div>
          ) : (
            <form className="csn-nl-form" onSubmit={handleSubscribe} noValidate>
              <div className="csn-nl-input-wrap">
                <i className="bi bi-envelope-at-fill csn-nl-input-icon" aria-hidden="true" />
                <input
                  id="newsletter-email"
                  type="email"
                  className="csn-nl-input"
                  placeholder="Enter your business email"
                  aria-label="Business email for early access"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                  required
                />
              </div>
              <button type="submit" className="csn-btn-primary csn-nl-submit" disabled={loading}>
                {loading ? (
                  <>
                    <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true" />
                    <span>Subscribing…</span>
                  </>
                ) : (
                  <>
                    <span>Notify Me at Launch</span>
                    <i className="bi bi-arrow-right" aria-hidden="true" />
                  </>
                )}
              </button>
            </form>
          )}

          <p className="csn-nl-privacy">
            <i className="bi bi-shield-check" aria-hidden="true" /> No spam, ever. Unsubscribe anytime.
          </p>

          {/* Socials */}
          <div className="csn-socials">
            {SOCIALS.map((s) => (
              <a
                key={s.platform}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="csn-social-link"
                aria-label={`Follow ATH APPS on ${s.platform}`}
              >
                <i className={`bi ${s.icon}`} aria-hidden="true" />
                <span>{s.handle}</span>
              </a>
            ))}
          </div>
        </div>

        {/* ── RIGHT COLUMN ─────────────────────────────── */}
        <div className="csn-right-col">

          {/* Ring Countdown */}
          <RingCountdown />

          {/* Product Mockup — no URL bar */}
          <div className="csn-mockup-wrap">
            <div className="csn-mockup-glow" aria-hidden="true" />
            <div className="csn-mockup-window">
              {/* Browser chrome — dots only, no URL */}
              <div className="csn-mockup-chrome">
                <div className="csn-chrome-dots">
                  <span className="csn-dot csn-dot--red" />
                  <span className="csn-dot csn-dot--yellow" />
                  <span className="csn-dot csn-dot--green" />
                </div>
                <div className="csn-chrome-title">ATH APPS — Preview</div>
                <div className="csn-chrome-actions">
                  <i className="bi bi-star-fill" style={{ color: "var(--ath-gold)", fontSize: "0.8rem" }} />
                </div>
              </div>

              {/* Screenshot */}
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
                <div className="csn-float-value">Online · Active</div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default CombinedSection;
