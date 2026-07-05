import React from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import About from "./components/About";
import Portfolio from "./components/Portfolio";
import Process from "./components/Process";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-black text-white overflow-x-hidden">

      {/* Navbar */}
      <Navbar />

      {/* Sections */}
      <div id="home">
        <Hero />
      </div>

      <div id="services">
        <Services />
      </div>

      <div id="about">
        <About />
      </div>

      <div id="portfolio">
        <Portfolio />
      </div>

      <div id="process">
        <Process />
      </div>

      <div id="pricing">
        <Pricing />
      </div>

      <div id="testimonials">
        <Testimonials />
      </div>

      <div id="faq">
        <FAQ />
      </div>

      <div id="contact">
        <Contact />
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
