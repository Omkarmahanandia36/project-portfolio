import React from 'react';
import { Database, Layout, Brain } from 'lucide-react';
import { motion } from 'framer-motion';

const Expertise = () => {
  const skills = [
    { icon: <Database size={40} />, title: "Backend", desc: "Spring Boot & MySQL architecture." },
    { icon: <Layout size={40} />, title: "Frontend", desc: "React & Next.js interactive UIs." },
    { icon: <Brain size={40} />, title: "AI Models", desc: "Python & ML integration (MediScript)." }
  ];

  return (
    <section id="expertise" className="bg-gray-100 py-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-4xl md:text-5xl font-bold mb-16 text-black"
        >
          MY EXPERTISE
        </motion.h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skills.map((skill, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="bg-white p-12 shadow-sm border-b-4 border-transparent hover:border-black transition-all duration-300"
            >
              <div className="mb-8 text-zinc-400">{skill.icon}</div>
              <h3 className="font-display text-2xl font-bold mb-4">{skill.title}</h3>
              <p className="text-gray-600">{skill.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;