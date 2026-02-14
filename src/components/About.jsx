import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="bg-zinc-900 text-white py-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
        
        {/* --- LEFT SIDE: IMAGE (Man Working) --- */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="w-full md:w-1/2"
        >
          <div className="relative w-full aspect-[4/5] rounded-lg overflow-hidden border border-zinc-800 group shadow-2xl">
            {/* Dark Overlay (Fades out on hover) */}
            <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-all duration-700 z-10"></div>
            
            {/* New Image: Man working on laptop */}
            <img 
              src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=800&q=80" 
              alt="Developer Working" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-100 group-hover:scale-105"
            />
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
          <h2 className="font-display text-4xl md:text-5xl font-bold mb-8">WHO I AM</h2>
          
          <p className="text-xl text-zinc-400 mb-6 leading-relaxed">
            I am a final-year MCA student at <span className="text-white font-bold">NIT Raipur</span>. When I'm not debugging Java backend logic, I'm crafting interactive React interfaces.
          </p>
          
          <p className="text-lg text-zinc-500 mb-8 leading-relaxed">
            From building tuition management systems for rural educators to predicting diseases with AI, I believe technology is best when it solves real human problems.
          </p>
          
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-8 mt-8 border-t border-zinc-800 pt-8">
            <div>
              <h3 className="text-4xl font-display font-bold text-white mb-2">3+</h3>
              <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Years Coding</p>
            </div>
            <div>
              <h3 className="text-4xl font-display font-bold text-white mb-2">10+</h3>
              <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Projects</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;