import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Home = () => {
  return (
    <section id="home" className="bg-white pt-32 pb-20 px-6 md:px-12 max-w-7xl mx-auto min-h-[90vh] flex flex-col justify-center">
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="font-display text-7xl md:text-9xl font-bold leading-[0.9] mb-8 text-black">
          CRAFTING <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-gray-200">DIGITAL.</span>
        </h1>
        
        <div className="max-w-2xl mt-12">
          <p className="text-2xl text-gray-800 mb-10 font-light">
            Full Stack Developer & MCA Student designing the future of web interaction.
          </p>
          
          <motion.a 
            href="#projects" 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 bg-black text-white px-10 py-5 font-bold uppercase tracking-wider hover:bg-zinc-800 transition-colors"
          >
            See My Work <ArrowRight size={20} />
          </motion.a>
        </div>
      </motion.div>
    </section>
  );
};

export default Home;