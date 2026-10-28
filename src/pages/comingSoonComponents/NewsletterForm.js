import React, { useState } from "react";
import toast from "react-hot-toast";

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

const NewsletterForm = () => {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = async (e) => {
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
    <section className="csn-nl-section" aria-label="Stay updated">
      <div className="csn-nl-card">
        {subscribed ? (
          /* ── Success state ── */
          <div className="csn-nl-success">
            <div className="csn-nl-success-icon">
              <i className="bi bi-check-circle-fill" />
            </div>
            <h2 className="csn-nl-success-title">You're on the list!</h2>
            <p className="csn-nl-success-text">
              We'll send you an exclusive early-access notification when ATH APPS goes live.
            </p>
          </div>
        ) : (
          /* ── Subscription form ── */
          <>
            <div className="csn-nl-tag">
              <i className="bi bi-bell-fill" aria-hidden="true" />
              <span>Get Notified</span>
            </div>

            <h2 className="csn-nl-title">
              Be First to Experience{" "}
              <span className="csn-gradient-text">ATH APPS</span>
            </h2>

            <p className="csn-nl-subtitle">
              Join our early-access list. Get launch updates, exclusive insights, and priority demo access — delivered straight to your inbox.
            </p>

            <form className="csn-nl-form" onSubmit={handleSubmit} noValidate>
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

              <button
                type="submit"
                className="csn-btn-primary csn-nl-submit"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm"
                      role="status"
                      aria-hidden="true"
                    />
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

            <p className="csn-nl-privacy">
              <i className="bi bi-shield-check" aria-hidden="true" /> No spam, ever. Unsubscribe anytime.
            </p>
          </>
        )}
      </div>

      {/* Social handles */}
      <div className="csn-socials">
        <p className="csn-socials-label">Follow Us</p>
        <div className="csn-socials-row">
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
    </section>
  );
};

export default NewsletterForm;
