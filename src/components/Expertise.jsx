import React from 'react';
import { Users, TrendingUp, Star, Headset, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { expertiseItems } from '../data/expertiseData';

const Expertise = () => {
  const iconsBySlug = {
    'influencer-marketing': Users,
    'digital-marketing': TrendingUp,
    'amazon-reviews': Star,
    'customer-support-service': Headset,
  };
  const visibleExpertiseItems = expertiseItems.filter(
    (item) => item.slug !== 'customer-support-service'
  );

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
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {visibleExpertiseItems.map((skill, index) => {
            const Icon = iconsBySlug[skill.slug] ?? Users;

            return (
            <motion.a
              key={skill.slug}
              href={`?expertise=${skill.slug}`}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="flex h-full flex-col bg-[#171717] p-12 shadow-[0_12px_40px_rgba(0,0,0,0.35)] border-b-4 border-transparent hover:border-[#cbb998] transition-all duration-300 group"
            >
              <div className="mb-8 text-[#cbb998]"><Icon size={40} /></div>
              <h3 className="font-display text-2xl font-bold mb-4 text-[#f3f1ec]">{skill.title}</h3>
              <p className="text-zinc-400 flex-1">{skill.desc}</p>
              <p className="mt-8 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wide text-[#d8c6a5] group-hover:text-[#f3f1ec]">
                View Proof Of Work <ArrowUpRight size={18} />
              </p>
            </motion.a>
          )})}
        </div>
      </div>
    </section>
  );
};

export default Expertise;
