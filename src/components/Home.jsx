import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <section id="home" className="relative overflow-hidden bg-transparent text-[#f3f1ec] pt-28 pb-24 min-h-[90vh] flex flex-col justify-center">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-[1.1fr_0.9fr] gap-12 items-center">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <p className="text-xs uppercase tracking-[0.35em] text-zinc-500 mb-6">RERBAAR</p>
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold leading-[0.95] tracking-tight mb-6 text-[#f3f1ec] max-w-4xl">
            review that sells <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#cbb998] to-[#e2d2b4]">influence that scale</span>
          </h1>
          
          <div className="max-w-2xl mt-10">
            <p className="text-lg sm:text-xl text-[#d7d1c7] mb-10 font-light">
              We translate customer reviews into refined digital experiences that sell and scale influence.
            </p>
            
            <motion.a 
              href="#projects" 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 bg-[#cbb998] text-[#101010] px-8 py-4 text-sm font-bold uppercase tracking-wider border border-[#cbb998] hover:bg-transparent hover:text-[#cbb998] transition-colors"
            >
              See Our Work <ArrowRight size={20} />
            </motion.a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="relative"
        >
          <div className="relative rounded-3xl border border-zinc-800 bg-[#151515] p-8 md:p-10 min-h-[22rem] overflow-hidden">
            <motion.div
              aria-hidden="true"
              className="absolute -top-24 -right-24 h-56 w-56 rounded-full bg-[#cbb998] opacity-15 blur-3xl"
              animate={{ y: [0, -10, 0], x: [0, 6, 0] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              aria-hidden="true"
              className="absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-[#2d3748] opacity-35 blur-3xl"
              animate={{ y: [0, 12, 0], x: [0, -8, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="relative z-10 flex flex-col gap-8">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">What We Deliver</p>
                <h3 className="font-display text-2xl md:text-3xl font-bold text-[#f3f1ec] mt-3">
                  Influence, trust, and measurable growth.
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-zinc-800 bg-white/5 p-4">
                  <p className="text-2xl font-display font-bold text-[#f3f1ec]">100+</p>
                  <p className="text-xs uppercase tracking-widest text-zinc-400">Influencers</p>
                </div>
                <div className="rounded-2xl border border-zinc-800 bg-white/5 p-4">
                  <p className="text-2xl font-display font-bold text-[#f3f1ec]">15+</p>
                  <p className="text-xs uppercase tracking-widest text-zinc-400">Campaigns</p>
                </div>
                <div className="rounded-2xl border border-zinc-800 bg-white/5 p-4">
                  <p className="text-2xl font-display font-bold text-[#f3f1ec]">24/7</p>
                  <p className="text-xs uppercase tracking-widest text-zinc-400">Support</p>
                </div>
                <div className="rounded-2xl border border-zinc-800 bg-white/5 p-4">
                  <p className="text-2xl font-display font-bold text-[#f3f1ec]">4.8★</p>
                  <p className="text-xs uppercase tracking-widest text-zinc-400">Avg. Rating</p>
                </div>
              </div>

              <div className="flex items-center gap-3 text-sm text-zinc-300">
                <span className="h-2 w-2 rounded-full bg-[#cbb998] animate-pulse"></span>
                Reviews, digital marketing, influencer outreach, and customer support—unified.
              </div>
            </div>
          </div>
        </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Home;
