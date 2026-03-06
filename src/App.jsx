import React from 'react';
import Navbar from './components/Navbar';
import Home from './components/Home'; // Or Hero.jsx if you haven't renamed it
import About from './components/About';
import Expertise from './components/Expertise';
import ExpertiseDetail from './components/ExpertiseDetail';
import Projects from './components/Projects';
import Testimonials from './components/Testimonials'; // <--- Import this
import Footer from './components/Footer';

function App() {
  const expertiseSlug =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('expertise') : null;
  const isExpertiseDetailPage = Boolean(expertiseSlug);

  return (
    <div className="relative font-sans text-[#f3f1ec] bg-[#0b0b0c] selection:bg-[#cbb998] selection:text-[#101010] overflow-x-hidden">
      {/* Ambient background to avoid flat black space */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute -top-56 -left-40 h-[34rem] w-[34rem] rounded-full bg-[#cbb998] opacity-10 blur-3xl"></div>
        <div className="absolute top-32 -right-40 h-[30rem] w-[30rem] rounded-full bg-[#2d3748] opacity-20 blur-3xl"></div>
        <div className="absolute bottom-[-14rem] left-1/3 h-[28rem] w-[28rem] rounded-full bg-[#6b7280] opacity-10 blur-3xl"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.05),transparent_55%)]"></div>
      </div>

      <div className="relative z-10">
        <Navbar isDetailPage={isExpertiseDetailPage} />
        {isExpertiseDetailPage ? (
          <ExpertiseDetail slug={expertiseSlug} />
        ) : (
          <>
            <Home />
            <About />
            <Expertise />
            <Projects />
            <Testimonials />
          </>
        )}
        <Footer />
      </div>
    </div>
  );
}

export default App;
