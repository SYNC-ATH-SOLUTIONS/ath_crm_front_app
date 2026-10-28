import React from "react";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="csn-footer">
      <div className="csn-footer-inner">
        {/* Brand row */}
        <div className="csn-footer-brand">
          <img
            src="/assets/img/athbrand.png"
            alt="ATH APPS"
            className="csn-footer-logo"
          />
          <span className="csn-brand-wordmark csn-footer-wordmark">ATH APPS</span>
        </div>

        {/* Tagline */}
        <p className="csn-footer-tagline">
          One App · One Team 
        </p>

        {/* Contact links */}
        <div className="csn-footer-contacts">
          <a href="mailto:danieleffiong@advancetechhub.com" className="csn-footer-contact-link">
            <i className="bi bi-envelope-fill" aria-hidden="true" />
            <span>danieleffiong@advancetechhub.com</span>
          </a>
          <span className="csn-footer-dot" aria-hidden="true">·</span>
          <a href="mailto:sales@advancetechhub.com" className="csn-footer-contact-link">
            <i className="bi bi-envelope-fill" aria-hidden="true" />
            <span>sales@advancetechhub.com</span>
          </a>
          <span className="csn-footer-dot" aria-hidden="true">·</span>
          <a
            href="https://wa.me/2348134996425"
            target="_blank"
            rel="noopener noreferrer"
            className="csn-footer-contact-link csn-footer-wa"
          >
            <i className="bi bi-whatsapp" aria-hidden="true" />
            <span>+234 813 499 6425</span>
          </a>
        </div>

        {/* Divider */}
        <hr className="csn-footer-divider" />

        {/* Copyright */}
        <p className="csn-footer-copy">
          &copy; {year} SYNC ATH Solutions Limited · Advance Tech Hub · All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
