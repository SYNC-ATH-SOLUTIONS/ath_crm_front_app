import React from "react";
import Navbar from "../../components/navbar/Navbar";
import { NavLink } from "react-router-dom";
import "./home.css";
import Hero from "../../components/hero/Hero";
import Features from "../../components/features/Features";
import Reviews from "../../components/reviews/Reviews";
import Integrations from "../../components/integrations/Integrations";
import Footer from "../../components/footer/Footer"

const Home = () => {
  return (
    <>
      <Navbar />

      <div className=" mb-5 mt-5">
      <Hero />

      </div>
      
    
      <div className=" mb-5 mt-5">
      <Features />
      </div>

      <Reviews />

      <Integrations />

      <Footer />
    </>
  );
};

export default Home;
