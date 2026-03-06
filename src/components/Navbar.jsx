import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ isDetailPage = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const prefix = isDetailPage ? './#' : '#';
  const navLinks = [
    { name: 'Home', href: `${prefix}home` },
    { name: 'About', href: `${prefix}about` },
    { name: 'Expertise', href: `${prefix}expertise` },
    { name: 'Projects', href: `${prefix}projects` },
    { name: 'Contact', href: `${prefix}contact` },
  ];

  return (
    <nav className="fixed w-full bg-[#0f0f10]/85 backdrop-blur-md z-50 border-b border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        <a href={`${prefix}home`} className="flex items-center gap-3 text-2xl font-display font-bold tracking-tighter text-[#f3f1ec]">
          <img
            src="/Gemini_Generated_Image_1tkhmr1tkhmr1tkh-removebg-preview.png"
            alt="Revbaar logo"
            className="h-9 w-9 object-contain"
          />
          <span>Revbaar</span>
        </a>
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-bold uppercase tracking-wide text-[#e6e2d9] hover:text-[#cbb998] transition-colors">
              {link.name}
            </a>
          ))}
        </div>
        <button className="md:hidden text-[#f3f1ec]" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }}
            className="md:hidden absolute top-20 left-0 w-full bg-[#0f0f10] border-b border-zinc-800 overflow-hidden"
          >
            <div className="p-6 flex flex-col gap-6">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="text-xl font-display font-bold uppercase text-[#f3f1ec] hover:text-[#cbb998] transition-colors">
                  {link.name}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
