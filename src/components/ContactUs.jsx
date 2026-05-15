import React, { useState } from 'react';
import Swal from 'sweetalert2';

const ContactUs = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: 'General Inquiry', message: '' });
  const [callBackNumber, setCallBackNumber] = useState(''); // Call back നമ്പറിന് വേണ്ടി

  const handleSubmit = async (e) => {
    e.preventDefault();
    const messageData = { ...formData, id: Date.now(), date: new Date().toLocaleString() };
    saveToDb(messageData);
  };

  // Call Back റിക്വസ്റ്റ് അയക്കാൻ
  const handleCallBack = async (e) => {
    e.preventDefault();
    const callBackData = { 
      id: Date.now(), 
      name: 'Call Back Request', 
      subject: 'Urgent Call Back', 
      message: `Please call me back at: ${callBackNumber}`, 
      date: new Date().toLocaleString() 
    };
    saveToDb(callBackData);
    setCallBackNumber('');
  };

  const saveToDb = async (data) => {
    try {
      await fetch("http://localhost:5000/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      Swal.fire({ title: "SENT", text: "We will contact you soon.", icon: "success", background: "#0d1110", color: "#d4c5b3" });
    } catch (err) { console.error(err); }
  };

  return (
    <section className="min-h-screen bg-[#0d1110] text-[#d4c5b3] py-24 px-6 lg:px-20 font-serif pt-40">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
        
        {/* --- Left Side: Quick Connect --- */}
        <div className="space-y-12">
          <h2 className="text-6xl lg:text-7xl italic leading-none">Quick <br /><span className="text-white/20">Contact.</span></h2>
          
          <div className="space-y-6">
            {/* 1. WhatsApp Direct Button */}
            <a 
              href="https://wa.me/9074681879?text=Hello%20Al-Khatt,%20I'm%20interested%20in%20a%20custom%20calligraphy%20piece." 
              target="_blank" 
              rel="noreferrer" 
              className="flex items-center justify-between bg-[#25D366]/10 border border-[#25D366]/20 p-8 rounded-[2rem] hover:bg-[#25D366]/20 transition-all group"
            >
              <div>
                <h4 className="text-xl font-bold text-[#25D366]">Chat with Artist</h4>
                <p className="text-[10px] mt-1 opacity-60 uppercase tracking-widest">WhatsApp Voice or Message</p>
              </div>
              <span className="text-2xl">→</span>
            </a>

            {/* 2. Request Call Back Form */}
            <div className="bg-white/5 border border-white/10 p-8 rounded-[2rem]">
              <h4 className="text-lg font-bold text-white mb-2">Request a Call Back</h4>
              <p className="text-[10px] mb-6 opacity-40 uppercase tracking-widest">Leave your number, we'll call you.</p>
              <form onSubmit={handleCallBack} className="flex gap-2">
                <input 
                  type="tel" placeholder="Your Phone Number" required
                  className="flex-1 bg-transparent border-b border-white/10 py-2 outline-none focus:border-[#d4c5b3] text-white"
                  value={callBackNumber} onChange={(e) => setCallBackNumber(e.target.value)}
                />
                <button type="submit" className="bg-[#d4c5b3] text-black px-6 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest">Request</button>
              </form>
            </div>
          </div>
        </div>

        {/* --- Right Side: Standard Form --- */}
        <div className="bg-white/[0.02] border border-white/5 p-10 rounded-[3rem] backdrop-blur-3xl">
          <p className="text-[10px] uppercase tracking-[0.3em] opacity-30 mb-8">Detailed Inquiry</p>
          <form onSubmit={handleSubmit} className="space-y-6">
             <input type="text" placeholder="Name" required className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-[#d4c5b3] text-white" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} />
             <input type="email" placeholder="Email" required className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-[#d4c5b3] text-white" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
             <textarea rows="3" placeholder="Describe your requirement..." required className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-[#d4c5b3] resize-none text-white" value={formData.message} onChange={(e) => setFormData({...formData, message: e.target.value})}></textarea>
             <button type="submit" className="w-full bg-[#d4c5b3] text-black py-5 rounded-2xl font-bold text-[10px] uppercase tracking-[0.4em] hover:bg-white transition-all">Send Inquiry</button>
          </form>
        </div>

      </div>
    </section>
  );
};

export default ContactUs;