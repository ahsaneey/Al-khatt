import React from 'react';
import { Link } from 'react-router-dom';


const Footer = () => {
  return (
    <footer className="bg-[#1a2421] text-[#d4c5b3] pt-20 pb-10 px-8 border-t border-white/5 font-serif">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* Brand Section */}
        <div className="md:col-span-1">
          <h2 className="text-2xl tracking-[0.3em] mb-6 text-white">AL-KHATT</h2>
          <p className="text-[11px] leading-relaxed opacity-60 uppercase tracking-widest">
            Transforming ancient tradition into modern luxury. Each stroke a story, each piece a masterpiece.
          </p>
        </div>

        {/* Quick Links */}
        

        {/* Company */}
        {/* <div>
          <h3 className="text-xs uppercase tracking-[0.2em] mb-6 text-white">Information</h3>
          <ul className="space-y-4 text-[10px] uppercase tracking-widest opacity-70">
            <li><Link to="/about" className="hover:text-white transition-colors">Our Story</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            <li><Link to="/shipping" className="hover:text-white transition-colors">Shipping & Returns</Link></li>
          </ul>
        </div> */}

        {/* Newsletter / Social */}
        <div>
          <h3 className="text-xs uppercase tracking-[0.2em] mb-6 text-white">Connect</h3>
          <div className="flex gap-5 mb-8">
           
            {/* <Twitter size={18} strokeWidth={1} className="cursor-pointer hover:text-white transition-colors" />
            <Mail size={18} strokeWidth={1} className="cursor-pointer hover:text-white transition-colors" /> */}
          </div>
          <p className="text-[10px] opacity-50 uppercase tracking-tighter">
            © 2026 AL-KHATT STUDIO. ALL RIGHTS RESERVED.
          </p>
        </div>

      </div>

      <div className="mt-20 text-center border-t border-white/5 pt-8">
        <p className="text-[9px] tracking-[0.5em] opacity-30 uppercase">Designed for Excellence</p>
      </div>
    </footer>
  );
};

export default Footer;