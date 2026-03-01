import React from 'react';
import { Users, TrendingUp, Star, Headset } from 'lucide-react';
import { motion } from 'framer-motion';

const Expertise = () => {
  const skills = [
    { icon: <Users size={40} />, title: "Influencer Marketing", desc: "Creator partnerships that build trust and drive action." },
    { icon: <TrendingUp size={40} />, title: "Digital Marketing", desc: "Performance campaigns across search, social, and web." },
    { icon: <Star size={40} />, title: "Amazon Reviews", desc: "Review programs that improve credibility and conversion." },
    { icon: <Headset size={40} />, title: "Customer Support Service", desc: "Responsive support that protects your brand experience." }
  ];

  return (
    <section id="expertise" className="bg-[#0f0f10]/80 py-32 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-4xl md:text-5xl font-bold mb-16 text-[#f3f1ec]"
        >
          OUR EXPERTISE
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((skill, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-[#171717] p-12 shadow-[0_12px_40px_rgba(0,0,0,0.35)] border-b-4 border-transparent hover:border-[#cbb998] transition-all duration-300"
            >
              <div className="mb-8 text-[#cbb998]">{skill.icon}</div>
              <h3 className="font-display text-2xl font-bold mb-4 text-[#f3f1ec]">{skill.title}</h3>
              <p className="text-zinc-400">{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;
