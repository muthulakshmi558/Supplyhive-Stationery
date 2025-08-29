import Navbar from "../components/Navbar";
import AboutBanner from "../components/AboutBanner";
import AboutFeatures from "../components/AboutFeatures";
import PenPencil from "../components/PenPencil";

import Team from "../components/Team"
import Footer from "../components/Footer";
import Bag from "../components/Bags";
import Stationary from "../components/AllStationary";

function About() {
  return (
    <>
      <Navbar />
      <AboutBanner />
      <AboutFeatures />
      <PenPencil />
      <Bag />
      <Stationary />
      <Team />
      <Footer />
    </>
  );
}

export default About;
