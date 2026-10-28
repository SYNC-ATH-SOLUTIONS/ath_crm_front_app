import React from "react";

const features = [
  {
    icon: "bi-people-fill",
    title: "Contacts Management",
    desc: "Centralize all customer details, interaction histories, and communication channels into one organized hub.",
  },
  {
    icon: "bi-list-task",
    title: "Tasks Management",
    desc: "Assign team tasks, schedule calls, and monitor daily activities with zero operational friction.",
  },
  {
    icon: "bi-ticket-detailed",
    title: "Deals Management",
    desc: "Track sales pipelines, progress deals seamlessly across stages, and accelerate revenue conversion.",
  },
  {
    icon: "bi-robot",
    title: "Sync Bot Automation",
    desc: "Deploy intelligent automation to capture inbound leads and engage customers 24/7 on WhatsApp and web.",
  },
];

const FeatureGrid = () => {
  return (
    <section className="ath-features-section">
      <div className="ath-section-header">
        <span className="ath-section-tag">CORE ATH CRM MODULES</span>
        <h2 className="ath-section-title">One Connected Platform for Your Operations</h2>
      </div>

      <div className="ath-features-grid">
        {features.map((feature, idx) => (
          <div className="ath-feature-card" key={idx}>
            <div className="ath-feature-icon-wrapper">
              <i className={`bi ${feature.icon}`} />
            </div>
            <h3 className="ath-feature-title">{feature.title}</h3>
            <p className="ath-feature-desc">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeatureGrid;
