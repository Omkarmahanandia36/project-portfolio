import React, { useState } from 'react';
import { Mail, MapPin, Linkedin, Instagram, Send, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  const [status, setStatus] = useState("Idle"); // Idle, Submitting, Success, Error

  const onSubmit = async (event) => {
    event.preventDefault();
    setStatus("Submitting");
    
    const formData = new FormData(event.target);
    
    // Use Web3 Forms
    formData.append("access_key", "8ccf70e3-243d-4760-a4ec-bfbfa39719c4");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      });

      const data = await response.json();

      if (data.success) {
        setStatus("Success");
        event.target.reset(); // Clear the form
        setTimeout(() => setStatus("Idle"), 5000); // Reset button after 5 seconds
      } else {
        console.log("Error", data);
        setStatus("Error");
      }
    } catch (error) {
      console.error("Submission failed", error);
      setStatus("Error");
    }
  };

  return (
    <footer id="contact" className="relative bg-[#0f0f10]/90 text-white pt-32 pb-12 overflow-hidden">
      
      {/* --- DECORATIVE BACKGROUND LOGO/TEXT --- */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <span className="absolute -top-20 -left-20 text-[20rem] font-display font-bold text-zinc-900/50 leading-none select-none opacity-20">
          GET
        </span>
        <span className="absolute top-40 -right-20 text-[20rem] font-display font-bold text-zinc-900/50 leading-none select-none opacity-20">
          IN TOUCH
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row gap-20">
        
        {/* --- LEFT SIDE: INFO & LOGO --- */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="md:w-1/2"
        >
          <h2 className="font-display text-5xl md:text-7xl font-bold mb-8 leading-tight">
            LET'S GROW <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-zinc-500">
              TOGETHER.
            </span>
          </h2>
          
          <p className="text-zinc-400 text-lg mb-12 max-w-md leading-relaxed">
            Need influencer marketing, digital campaigns, reviews growth, or customer support? 
            Let's build a plan that elevates trust and drives measurable results.
          </p>

          <div className="mb-12">
            <div className="w-full h-64 rounded-2xl overflow-hidden border border-zinc-800 bg-[#0f0f10]">
              <iframe
                title="Rourkela Map"
                src="https://www.google.com/maps?q=Rourkela&output=embed"
                className="w-full h-full"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>

          <div className="space-y-6 mb-12">
            <a
              href="https://share.google/NG1Z0tbDTotXuluWz"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-4 group cursor-pointer"
            >
              <div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center group-hover:bg-[#cbb998] transition-colors duration-300">
                <MapPin size={20} className="text-white group-hover:text-[#101010] transition-colors" />
              </div>
              <div>
                <p className="text-xs text-zinc-500 uppercase tracking-widest font-bold">Location</p>
                <p className="text-xl font-display font-bold">Rourkela</p>
              </div>
            </a>
          </div>

          <div className="flex gap-4">
            {[
              { Icon: Linkedin, href: "https://www.linkedin.com/company/revbaar" },
              { Icon: Instagram, href: "https://www.instagram.com/revbaar/" },
            ].map(({ Icon, href }, i) => (
              <a key={i} href={href} className="w-12 h-12 border border-zinc-800 rounded-full flex items-center justify-center hover:bg-[#cbb998] hover:text-[#101010] transition-all duration-300">
                <Icon size={20} />
              </a>
            ))}
          </div>
        </motion.div>

        {/* --- RIGHT SIDE: FORM --- */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="md:w-1/2 bg-zinc-900/30 p-8 md:p-12 rounded-2xl border border-zinc-800 backdrop-blur-sm"
        >
          {/* Note: Added onSubmit handler here */}
          <form onSubmit={onSubmit} className="flex flex-col gap-8">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="group">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2 block group-focus-within:text-yellow-500 transition-colors">First Name</label>
                {/* Note: Added name="first_name" and required */}
                <input type="text" name="first_name" required className="w-full bg-transparent border-b border-zinc-700 py-3 text-xl focus:outline-none focus:border-yellow-500 transition-colors placeholder-zinc-800 text-white" placeholder="Aarav" />
              </div>
              <div className="group">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2 block group-focus-within:text-yellow-500 transition-colors">Last Name</label>
                {/* Note: Added name="last_name" and required */}
                <input type="text" name="last_name" required className="w-full bg-transparent border-b border-zinc-700 py-3 text-xl focus:outline-none focus:border-yellow-500 transition-colors placeholder-zinc-800 text-white" placeholder="Sharma" />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="group">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2 block group-focus-within:text-yellow-500 transition-colors">Email</label>
                {/* Note: Added name="email" and required */}
                <input type="email" name="email" required className="w-full bg-transparent border-b border-zinc-700 py-3 text-xl focus:outline-none focus:border-yellow-500 transition-colors placeholder-zinc-800 text-white" placeholder="john@example.com" />
              </div>
              <div className="group">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2 block group-focus-within:text-yellow-500 transition-colors">Phone</label>
                {/* Note: Added name="phone" */}
                <input type="tel" name="phone" className="w-full bg-transparent border-b border-zinc-700 py-3 text-xl focus:outline-none focus:border-yellow-500 transition-colors placeholder-zinc-800 text-white" placeholder="+91 98765 43210" />
              </div>
            </div>
            
            <div className="group">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2 block group-focus-within:text-yellow-500 transition-colors">Message</label>
              {/* Note: Added name="message" and required */}
              <textarea name="message" required rows="4" className="w-full bg-transparent border-b border-zinc-700 py-3 text-xl focus:outline-none focus:border-yellow-500 transition-colors placeholder-zinc-800 text-white resize-none" placeholder="Tell me about your project..."></textarea>
            </div>

            {/* Dynamic Submit Button */}
            <button 
              type="submit" 
              disabled={status === "Submitting"}
              className={`py-4 px-8 font-bold uppercase tracking-wider mt-4 transition-colors flex items-center justify-center gap-3 group
                ${status === "Success" ? "bg-green-500 text-white" : "bg-[#cbb998] text-[#101010] hover:bg-[#e2d2b4]"}
                ${status === "Submitting" ? "opacity-70 cursor-not-allowed" : ""}
              `}
            >
              {status === "Idle" && <><Send size={18} className="group-hover:translate-x-1 transition-transform" /> Send Message</>}
              {status === "Submitting" && "Sending..."}
              {status === "Success" && <><CheckCircle size={18} /> Message Sent!</>}
              {status === "Error" && "Error. Try Again."}
            </button>
          </form>
        </motion.div>

      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-24 pt-8 border-t border-zinc-900 text-sm text-zinc-600 flex flex-col md:flex-row justify-between items-center gap-4">
        <p>© 2026 Revbaar.</p>
        <p>All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
