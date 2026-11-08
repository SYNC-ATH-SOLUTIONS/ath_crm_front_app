import React, { useState, useEffect } from "react";
import AmbientCanvas from "./comingSoonComponents/AmbientCanvas";
import Navbar from "./comingSoonComponents/Navbar";
import CombinedSection from "./comingSoonComponents/CombinedSection";
import Footer from "./comingSoonComponents/Footer";
import DemoModal from "./comingSoonComponents/DemoModal";
import "./ComingSoon.css";

const ComingSoon = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const scriptSrc =
      "https://ath-crm-server-app.onrender.com/api/flow/embed/6ae8beb18319a21f3a955f53";
    const existing = document.querySelector(`script[src="${scriptSrc}"]`);
    if (!existing) {
      const script = document.createElement("script");
      script.src = scriptSrc;
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div className="ath-coming-soon-wrapper">
      <AmbientCanvas />
      <div className="ath-page-layout">
        <Navbar onOpenDemoModal={() => setIsModalOpen(true)} />
        <CombinedSection onOpenDemoModal={() => setIsModalOpen(true)} />
        <Footer />
      </div>
      <DemoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default ComingSoon;
