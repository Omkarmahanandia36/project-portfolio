import React from 'react';
import { Github, ExternalLink, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Projects = () => {
  const projects = [
    {
      title: "MediScript AI",
      category: "Healthcare & ML",
      desc: "A disease prediction system that analyzes medicine names and symptoms to provide intelligent health insights. Built to bridge the gap between rural patients and medical knowledge.",
      tech: ["Python", "ML", "React"],
      // Reliable Unsplash Image: Doctor with Tablet/Interface
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80" 
    },
    {
      title: "DS Visualizer",
      category: "Educational Tool",
      desc: "Interactive tool visualizing Stacks, Queues, Linked Lists, and Sorting Algorithms. Helps students grasp complex data structures through real-time animation.",
      tech: ["React", "Algorithms", "Vite"],
      // Reliable Unsplash Image: Code/Data Screen
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80"
    },
    {
      title: "Rural Tuition Manager",
      category: "Management System",
      desc: "A full-stack solution for rural educators to track student attendance and fee payments efficiently. Solves the problem of manual record-keeping in village tuition centers.",
      tech: ["Spring Boot", "MySQL", "React"],
      // Reliable Unsplash Image: Notebook/Writing
      image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80"
    }
  ];

  return (
    <section id="projects" className="py-24 bg-white px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="font-display text-5xl md:text-6xl font-bold mb-6 text-black">
            SELECTED WORK
          </h2>
          <div className="h-1 w-20 bg-black"></div>
        </motion.div>
        
        {/* Projects List */}
        <div className="flex flex-col gap-20">
          {projects.map((project, index) => (
            <motion.div 
              key={index} 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="flex flex-col md:flex-row gap-12 items-center group"
            >
              
              {/* --- IMAGE CARD (LEFT) --- */}
              <div className="w-full md:w-3/5 overflow-hidden rounded-lg shadow-xl relative aspect-video bg-gray-200">
                {/* Image Overlay */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500 z-10 pointer-events-none"></div>
                
                <motion.img 
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.6 }}
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  onError={(e) => {e.target.style.display = 'none'}} // Hides image if it fails to load
                />
              </div>
              
              {/* --- CONTENT (RIGHT) --- */}
              <div className="w-full md:w-2/5 flex flex-col justify-center">
                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
                  {project.category}
                </span>
                
                <h3 className="font-display text-4xl font-bold mb-6 text-black group-hover:text-zinc-600 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 text-lg leading-relaxed mb-8">
                  {project.desc}
                </p>

                {/* Tech Stack Tags */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tech.map(t => (
                    <span key={t} className="px-3 py-1 bg-gray-100 text-xs font-bold uppercase tracking-wider text-gray-600 rounded-sm">
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-6">
                  <a href="#" className="flex items-center gap-2 font-bold uppercase text-sm border-b-2 border-black pb-1 hover:text-gray-600 hover:border-gray-600 transition-colors group/link">
                    View Project <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                  </a>
                  <a href="#" className="p-2 hover:bg-gray-100 rounded-full transition-colors text-black">
                    <Github size={24} />
                  </a>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;