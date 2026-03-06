import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const About = () => {
  const slides = [
    {
      name: "Reviews Management",
      desc: "Authentic review programs that build trust, improve ratings, and lift conversions.",
      src: "/about/reviews_marketing.jpg",
    },
    {
      name: "Digital Marketing",
      desc: "Performance-led campaigns that grow reach and demand across channels.",
      src: "/about/marketing.jpg",
    },
    {
      name: "Search Engine Optimization",
      desc: "Structured SEO that improves visibility, relevance, and inbound leads.",
      src: "/about/Search_engine_optimization.jpg",
    },
  ];

  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % slides.length);
    }, 5200);

    return () => clearInterval(intervalId);
  }, [slides.length]);

  return (
    <section id="about" className="bg-[#0f0f10]/80 text-white py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
        
        {/* --- LEFT SIDE: ABSTRACT BRAND PANEL --- */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-5/12"
        >
          <div className="relative w-full max-w-md mx-auto aspect-[3/4] rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl bg-[#121212]">
            <AnimatePresence mode="wait">
              <motion.img
                key={slides[activeSlide].src}
                src={slides[activeSlide].src}
                alt={slides[activeSlide].name}
                className="absolute inset-0 w-full h-full object-cover"
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
              />
            </AnimatePresence>

            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent"></div>

            <div className="absolute inset-0 flex flex-col justify-end p-8">
              <div className="text-xs uppercase tracking-[0.35em] text-zinc-400">Revbaar</div>
              <div className="mt-3 font-display text-3xl md:text-4xl font-bold text-[#f3f1ec]">
                {slides[activeSlide].name}
              </div>
              <div className="mt-3 text-sm text-zinc-300 max-w-sm">
                {slides[activeSlide].desc}
              </div>
            </div>
          </div>
        </motion.div>

        {/* --- RIGHT SIDE: CONTENT --- */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-full md:w-1/2"
        >
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-8">WHO WE ARE</h2>
          
          <p className="text-xl text-zinc-400 mb-6 leading-relaxed">
            We deliver influencer marketing, digital marketing, reviews management, and customer support services that build trust and accelerate growth.
          </p>
          
          <p className="text-lg text-zinc-500 mb-8 leading-relaxed">
            Our team combines strategy, execution, and measurable performance to strengthen your brand presence, improve engagement, and convert customers at scale.
          </p>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-8 mt-8 border-t border-zinc-800 pt-8">
            <div>
              <h3 className="text-4xl font-display font-bold text-white mb-2">6+</h3>
              <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Years Experience</p>
            </div>
            <div>
              <h3 className="text-4xl font-display font-bold text-white mb-2">15+</h3>
              <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Campaigns Delivered</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

