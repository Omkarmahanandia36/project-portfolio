import React from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home'; // Or Hero.jsx if you haven't renamed it
import About from './components/About';
import Expertise from './components/Expertise';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials'; // <--- Import this
import Footer from './components/Footer';

function App() {
  return (
    <div className="font-sans text-brand-black bg-white selection:bg-black selection:text-white overflow-x-hidden">
      <Navbar />
      <Home />
      <About />
      <Expertise />
      <Projects />
      <Testimonials /> {/* <--- Add this here */}
      <Footer />
    </div>
  );
}

export default App;