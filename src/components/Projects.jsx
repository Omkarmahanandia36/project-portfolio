import React from 'react';
import { motion } from 'framer-motion';

const Projects = () => {
  const clients = [
    { name: "Jahnabi Rajkhowa", src: "/clients/Screenshot_20260228_233401.jpg.jpeg" },
    { name: "Aditya Thakare", src: "/clients/aditya_thakare.jpg.jpeg" },
    { name: "Anweshaa Chowdhury", src: "/clients/anweshaa_chowdhury.jpg.jpeg" },
    { name: "Bonnie Sarkar", src: "/clients/bonnie_sarkar.jpg.jpeg" },
    { name: "Dhiraj Sanap", src: "/clients/Dhiraj%20sanap.jpeg" },
    { name: "Nilraj Kadam", src: "/clients/nilraj_kadam.jpeg" },
    { name: "Omkar Bolke", src: "/clients/Omkar_Bolke.jpg.jpeg" },
    { name: "Sumeet Kamath", src: "/clients/sumeet_kamath.jpeg" },
  ];

  const marqueeClients = [...clients, ...clients];

  return (
    <section id="projects" className="py-24 bg-[#0f0f10]/80 px-6 md:px-12 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <p className="text-xs font-bold text-zinc-500 uppercase tracking-[0.3em] mb-4">
            Our Clients
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-[#f3f1ec]">
            Trusted By Brands & Creators
          </h2>
        </motion.div>

        <div className="relative overflow-hidden border border-zinc-800 rounded-2xl bg-[#141414]">
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0f0f10] to-transparent z-10 pointer-events-none"></div>
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0f0f10] to-transparent z-10 pointer-events-none"></div>

          <div className="flex gap-8 w-max py-10 px-6 marquee-right">
            {marqueeClients.map((client, i) => (
              <div key={`${client.src}-${i}`} className="flex flex-col items-center">
                <div className="w-36 h-36 md:w-40 md:h-40 rounded-2xl overflow-hidden bg-[#0f0f10] border border-zinc-800 shadow-[0_16px_36px_rgba(0,0,0,0.5)] flex items-center justify-center">
                  <img
                    src={client.src}
                    alt={client.name}
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                </div>
                <p className="mt-3 text-xs font-bold uppercase tracking-widest text-zinc-400">
                  {client.name}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-sm text-zinc-400 mt-6 text-center">
          We have more than 500+ influencers in our network.
        </p>

      </div>
    </section>
  );
};

export default Projects;
