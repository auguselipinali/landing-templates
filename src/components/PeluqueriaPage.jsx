import React from "react";
import LandingPage from "./LandingPage.jsx";
import BookingSection from "./BookingSection.jsx";
import { landingConfigPeluqueria } from "../config/clientePeluqueria.js";

const PeluqueriaPage = () => {
  return (
    <>
      <LandingPage config={landingConfigPeluqueria} />
      <BookingSection />
    </>
  );
};

export default PeluqueriaPage;
