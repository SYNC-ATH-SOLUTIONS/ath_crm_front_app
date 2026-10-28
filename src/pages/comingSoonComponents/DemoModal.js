import React, { useState, useEffect } from "react";
import toast from "react-hot-toast";

const DemoModal = ({ isOpen, onClose }) => {
  const [copiedEmail, setCopiedEmail] = useState("");
  // const [demoName, setDemoName] = useState("");
  // const [demoEmail, setDemoEmail] = useState("");
  // const [demoCompany, setDemoCompany] = useState("");

  // Listen for Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Copy email to clipboard helper
  const handleCopyEmail = (email) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email);
      setCopiedEmail(email);
      toast.success(`Copied ${email} to clipboard!`);
      setTimeout(() => setCopiedEmail(""), 2500);
    } else {
      toast.success(`Email: ${email}`);
    }
  };

  // Dispatch demo request
  // const handleDemoSubmit = (e) => {
  //   e.preventDefault();
  //   if (!demoName || !demoEmail) {
  //     toast.error("Please provide your name and work email.");
  //     return;
  //   }

  //   const textMsg = encodeURIComponent(
  //     `Hello ATH APPS Team, I would like to book a demo session.\nName: ${demoName}\nEmail: ${demoEmail}\nCompany: ${demoCompany || "N/A"}`
  //   );
  //   const waUrl = `https://wa.me/2348134996425?text=${textMsg}`;

  //   toast.success("Demo request initiated! Redirecting to WhatsApp...");
  //   setTimeout(() => {
  //     window.open(waUrl, "_blank", "noopener,noreferrer");
  //     onClose();
  //     setDemoName("");
  //     setDemoEmail("");
  //     setDemoCompany("");
  //   }, 900);
  // };

  return (
    <div
      className="ath-modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="ath-modal-title"
    >
      <div className="ath-modal-dialog">
        {/* Close Button */}
        <button
          type="button"
          className="ath-modal-close-btn"
          onClick={onClose}
          aria-label="Close Modal"
        >
          <i className="bi bi-x-lg" />
        </button>

        {/* Modal Header */}
        <div className="ath-modal-header">
          <div className="ath-modal-icon-badge">
            <i className="bi bi-calendar2-check-fill" />
          </div>
          <h2 id="ath-modal-title" className="ath-modal-title">
            Book ATH APPS Demo Session
          </h2>
          <p className="ath-modal-subtitle">
            Connect directly with our solutions architects to explore tailored workflows, enterprise integrations, and platform capabilities.
          </p>
        </div>

        {/* Section 1: Book via WhatsApp (Fastest Response) */}
        <div className="ath-modal-whatsapp-card">
          <div className="ath-whatsapp-header">
            <div className="ath-whatsapp-title-group">
              <div className="ath-whatsapp-icon-round">
                <i className="bi bi-whatsapp" />
              </div>
              <div>
                <div className="ath-whatsapp-label">Instant WhatsApp Booking</div>
                <div className="ath-whatsapp-number-badge">+2348134996425</div>
              </div>
            </div>

            <div className="ath-whatsapp-status">
              <span className="ath-status-dot" style={{ width: 6, height: 6 }} />
              <span>Online</span>
            </div>
          </div>

          {/* WhatsApp Direct Redirection */}
          <a
            href="https://wa.me/2348134996425?text=Hello%20ATH%20APPS%20Team%2C%20I%20would%20like%20to%20book%20a%20demo%20session%20for%20the%20CRM%20platform."
            target="_blank"
            rel="noopener noreferrer"
            className="ath-btn-whatsapp-cta"
            id="btn-whatsapp-redirect"
          >
            <i className="bi bi-whatsapp" style={{ fontSize: "1.2rem" }} />
            <span>Book via WhatsApp (+2348134996425)</span>
          </a>
        </div>

        {/* Section 2: Email Direct Contacts */}
        <div className="ath-modal-divider">Or Contact Our Team via Email</div>

        <div className="ath-emails-group">
          {/* Email 1: danieleffiong@advancetechhub.com */}
          <div className="ath-email-item">
            <div className="ath-email-meta">
              <i className="bi bi-person-badge-fill ath-email-icon" />
              <div>
                <div style={{ fontSize: "0.72rem", color: "var(--ath-text-dim)", textTransform: "uppercase" }}>
                  Executive / Product Lead
                </div>
                <a
                  href="mailto:danieleffiong@advancetechhub.com?subject=ATH%20APPS%20Demo%20Session%20Request"
                  className="ath-email-address"
                >
                  danieleffiong@advancetechhub.com
                </a>
              </div>
            </div>
            <button
              type="button"
              className={`ath-btn-copy-email ${copiedEmail === "danieleffiong@advancetechhub.com" ? "copied" : ""}`}
              onClick={() => handleCopyEmail("danieleffiong@advancetechhub.com")}
              title="Copy email to clipboard"
            >
              <i className={`bi ${copiedEmail === "danieleffiong@advancetechhub.com" ? "bi-check2" : "bi-clipboard"}`} />
              <span>{copiedEmail === "danieleffiong@advancetechhub.com" ? "Copied" : "Copy"}</span>
            </button>
          </div>

          {/* Email 2: sales@advancetechhub.com */}
          <div className="ath-email-item">
            <div className="ath-email-meta">
              <i className="bi bi-briefcase-fill ath-email-icon" />
              <div>
                <div style={{ fontSize: "0.72rem", color: "var(--ath-text-dim)", textTransform: "uppercase" }}>
                  Sales & Enterprise Inquiries
                </div>
                <a
                  href="mailto:sales@advancetechhub.com?subject=ATH%20APPS%20Demo%20Session%20Request"
                  className="ath-email-address"
                >
                  sales@advancetechhub.com
                </a>
              </div>
            </div>
            <button
              type="button"
              className={`ath-btn-copy-email ${copiedEmail === "sales@advancetechhub.com" ? "copied" : ""}`}
              onClick={() => handleCopyEmail("sales@advancetechhub.com")}
              title="Copy email to clipboard"
            >
              <i className={`bi ${copiedEmail === "sales@advancetechhub.com" ? "bi-check2" : "bi-clipboard"}`} />
              <span>{copiedEmail === "sales@advancetechhub.com" ? "Copied" : "Copy"}</span>
            </button>
          </div>
        </div>

        {/* Section 3: Quick Demo Request Dispatch
        <form onSubmit={handleDemoSubmit} className="ath-modal-form">
          <div className="ath-modal-form-title">
            <i className="bi bi-send-fill me-1" /> Quick Schedule Dispatch
          </div>

          <input
            type="text"
            placeholder="Your Full Name *"
            className="ath-modal-input"
            value={demoName}
            onChange={(e) => setDemoName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Work Email Address *"
            className="ath-modal-input"
            value={demoEmail}
            onChange={(e) => setDemoEmail(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Company / Team Name (Optional)"
            className="ath-modal-input"
            value={demoCompany}
            onChange={(e) => setDemoCompany(e.target.value)}
          />

          <button type="submit" className="ath-btn-submit-request">
            <span>Dispatch Demo Request</span>
            <i className="bi bi-arrow-right ms-2" />
          </button>
        </form> */}

        <div className="ath-modal-footer-note">
          <i className="bi bi-clock-history me-1" /> Standard demo response time: under 2 business hours.
        </div>
      </div>
    </div>
  );
};

export default DemoModal;
