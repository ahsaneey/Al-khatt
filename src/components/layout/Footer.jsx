import React from 'react';
import { Link } from 'react-router-dom';
import Swal from 'sweetalert2';

const Footer = () => {
  const showContactDetails = (e) => {
    e.preventDefault(); 
    Swal.fire({
      title: '<span style="font-family: serif; color: #d4c5b3; letter-spacing: 2px;">CONTACT CURATOR</span>',
      html: `
        <div style="text-align: center; color: #d4c5b3; font-family: serif; line-height: 2.5; padding: 20px 0;">
          <p style="margin: 0;">Instagram: <a href="https://instagram.com/ahsu.noonWalQalam" target="_blank" style="color: white; text-decoration: none;"><b>@al_khatt_studio</b></a></p>
          <p style="margin: 0;">WhatsApp: <a href="https://wa.me/9074681879" target="_blank" style="color: white; text-decoration: none;"><b>+91 98765 43210</b></a></p>
          <p style="margin: 0;">Email: <b>hello@alkhatt.studio</b></p>
        </div>
      `,
      background: '#141c1a',
      showConfirmButton: false,
      showCloseButton: true,
      color: '#d4c5b3'
    });
  };

  return (
    <footer className="bg-[#0d1110] text-[#d4c5b3] pt-20 pb-10 px-8 border-t border-white/5 font-serif">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        
        {/* --- Brand Section --- */}
        <div className="md:col-span-2">
          <h2 className="text-2xl tracking-[0.3em] mb-6 text-white italic">AL-KHATT</h2>
          <p className="text-[11px] leading-relaxed opacity-40 uppercase tracking-[0.2em] max-w-sm">
            Transforming ancient tradition into modern luxury. <br /> 
            Each stroke a story, each piece a masterpiece.
          </p>
        </div>

        {/* --- Information Section --- */}
        <div>
          <h3 className="text-[10px] uppercase tracking-[0.3em] mb-8 text-white opacity-90">Information</h3>
          <ul className="space-y-4 text-[10px] uppercase tracking-[0.2em] opacity-60">
            <li><Link to="/about" className="hover:text-[#d4c5b3] hover:opacity-100 transition-all">Our Story</Link></li>
            {/* Contact Us - SweetAlert വിളിക്കുന്നു */}
            <li>
              <Link to="/contact" className="hover:text-white transition-colors">
                 Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* --- Connect Section --- */}
        <div>
          <h3 className="text-[10px] uppercase tracking-[0.3em] mb-8 text-white opacity-90">Connect</h3>
          <div className="flex flex-col gap-4 text-[10px] uppercase tracking-[0.2em] opacity-60">
            <a href="https://instagram.com/ahsu.noonwalqalam" target="_blank" rel="noreferrer" className="hover:text-white transition-all">
              Instagram — @ahsu.noonwalqalam
            </a>
            <a href="https://wa.me/9074681879" target="_blank" rel="noreferrer" className="hover:text-white transition-all">
              WhatsApp — Inquiries
            </a>
          </div>
          <p className="text-[9px] opacity-30 uppercase tracking-widest mt-10">
            © 2026 AL-KHATT STUDIO.
          </p>
        </div>

      </div>

      <div className="mt-20 text-center border-t border-white/5 pt-8">
        <p className="text-[9px] tracking-[0.5em] opacity-20 uppercase font-sans">Designed for Excellence</p>
      </div>
    </footer>
  );
};

export default Footer;