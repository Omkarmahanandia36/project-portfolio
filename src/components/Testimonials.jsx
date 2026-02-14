import React from 'react';
import { Quote } from 'lucide-react';
import { motion } from 'framer-motion';

const Testimonials = () => {
  const reviews = [
    {
      text: "Working with T. Harris was a game-changer for our business. Their SEO strategies brought us to the top of search results, resulting in increased traffic and conversions.",
      author: "Samantha W."
    },
    {
      text: "I highly recommend T. Harris for SEO services. Their team's expertise and dedication have significantly improved our online visibility and search engine rankings.",
      author: "Michael K."
    },
    {
      text: "Choosing T. Harris for SEO was the best decision we made. Their tailored approach and continuous optimization have boosted our website traffic and revenue.",
      author: "Jessica L."
    }
  ];

  return (
    <section id="testimonials" className="bg-black text-white py-24 px-6 md:px-12 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center justify-center gap-6"
          >
            {/* Gold Title */}
            <h2 className="font-display text-4xl md:text-5xl font-bold text-yellow-500">
              Testimonials
            </h2>
            
            {/* Subtitle with Bold */}
            <p className="font-sans text-xl md:text-2xl font-light text-white tracking-wide">
              <span className="font-bold">Client Reviews</span> & Feedback
            </p>
            
            {/* Centered Description with Bold */}
            <p className="text-zinc-400 text-lg leading-relaxed max-w-3xl mx-auto mt-4">
              Our clients trust us to <strong className="text-zinc-200">boost their online presence</strong>. Discover what they have to say about the <strong className="text-zinc-200">impact we've made</strong> on their businesses.
            </p>
          </motion.div>
        </div>

        {/* 3-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              className="flex flex-col justify-between bg-zinc-900/40 p-8 rounded-sm hover:bg-zinc-900 transition-colors border border-zinc-800/50 hover:border-zinc-700"
            >
              <div>
                <Quote size={32} className="text-yellow-500 mb-6 fill-yellow-500 opacity-80" />
                <p className="text-lg font-light leading-relaxed mb-8 text-zinc-300 italic">
                  "{review.text}"
                </p>
              </div>
              
              <div className="border-t border-zinc-800 pt-4">
                <p className="font-display font-bold text-base tracking-wide text-white">
                  — {review.author}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;