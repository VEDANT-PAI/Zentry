import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Features from "./components/Features";
import Nexus from "./components/Nexus";
import WhoWeAre from "./components/WhoWeAre";
import BentoMetrics from "./components/BentoMetrics";
import Partners from "./components/Partners";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

const App = () => {
  return (
    <main className="relative min-h-screen w-screen overflow-x-hidden bg-black font-general antialiased selection:bg-yellow-300 selection:text-black">
      <Navbar />
      <Hero />
      <About />
      <Features />
      <Nexus />
      <WhoWeAre />
      <BentoMetrics />
      <Partners />
      <Contact />
      <Footer />
    </main>
  );
};

export default App;
