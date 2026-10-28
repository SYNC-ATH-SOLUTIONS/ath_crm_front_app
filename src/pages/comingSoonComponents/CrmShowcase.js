import React from "react";

const CrmShowcase = () => {
  return (
    <section className="ath-showcase-wrapper" aria-label="ATH CRM Preview">
      <div className="ath-showcase-glow" />

      <div className="ath-showcase-window">
        {/* Clean Application Chrome Header (No fake URLs) */}
        <div className="ath-window-header">
          <div className="ath-window-dots">
            <span className="ath-window-dot red" />
            <span className="ath-window-dot yellow" />
            <span className="ath-window-dot green" />
          </div>

          <div className="ath-window-title">
            <i className="bi bi-layers-fill me-2" style={{ color: "var(--ath-gold-main)" }} />
            <span>ATH CRM Preview</span>
          </div>

          <div className="ath-window-badge">
            <span className="ath-status-dot" style={{ width: 6, height: 6 }} />
            <span>Under Development</span>
          </div>
        </div>

        {/* Mockup Preview Body */}
        <div className="ath-showcase-body">
          <img
            src="/assets/img/dots-crm-tool.png"
            alt="ATH CRM Platform Interface"
            className="ath-crm-image"
          />

          {/* Dynamic Interactive Callouts */}
          <div className="ath-floating-badge ath-floating-badge-1">
            <i className="bi bi-lightning-charge-fill" style={{ color: "var(--ath-gold-main)" }} />
            <span>One App, One Team</span>
          </div>

          <div className="ath-floating-badge ath-floating-badge-2">
            <i className="bi bi-whatsapp" style={{ color: "#25d366" }} />
            <span>WhatsApp &amp; Sync Bot Ready</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CrmShowcase;
