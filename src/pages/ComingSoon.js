import React, { useState } from "react";
import AmbientCanvas from "./comingSoonComponents/AmbientCanvas";
import Navbar from "./comingSoonComponents/Navbar";
import CombinedSection from "./comingSoonComponents/CombinedSection";
import Footer from "./comingSoonComponents/Footer";
import DemoModal from "./comingSoonComponents/DemoModal";
import "./ComingSoon.css";

const ComingSoon = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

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
