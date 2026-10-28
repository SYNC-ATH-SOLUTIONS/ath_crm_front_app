import React from "react";

const socialLinks = [
  {
    platform: "LinkedIn",
    handle: "@officialathapps",
    url: "https://www.linkedin.com/company/officialathapps",
    icon: "bi-linkedin",
    typeClass: "linkedin",
  },
  {
    platform: "Instagram",
    handle: "@officialathapps",
    url: "https://www.instagram.com/officialathapps",
    icon: "bi-instagram",
    typeClass: "instagram",
  },
  {
    platform: "Facebook",
    handle: "@officialathapss",
    url: "https://www.facebook.com/officialathapss",
    icon: "bi-facebook",
    typeClass: "facebook",
  },
];

const SocialChannels = () => {
  return (
    <section className="ath-socials-section" aria-label="Official Social Channels">
      <h3 className="ath-socials-title">Connect with Official ATH Channels</h3>

      <div className="ath-socials-grid">
        {socialLinks.map((item, idx) => (
          <a
            key={idx}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`ath-social-card ${item.typeClass}`}
            aria-label={`Follow ATH APPS on ${item.platform}`}
          >
            <div className="ath-social-icon-box">
              <i className={`bi ${item.icon}`} />
            </div>
            <div className="ath-social-meta">
              <div className="ath-social-name">{item.platform}</div>
              <div className="ath-social-handle">{item.handle}</div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default SocialChannels;
