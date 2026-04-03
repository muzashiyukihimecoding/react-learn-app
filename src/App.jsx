import React from "react";
import Navbar from "./components/general/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import DevProfile from "./components/DevProfile";
import Contact from "./components/Contact";
import Footer from "./components/general/Footer";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Services />
        <DevProfile />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
