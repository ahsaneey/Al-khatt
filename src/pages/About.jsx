import React from "react";
import { Link } from "react-router-dom";
import artistImg from "../assets/image2.jpeg";

export default function AboutPage() {
  return (
    <div className="w-full min-h-screen bg-[#1a2421] text-[#d4c5b3] font-light">
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          
          <div className="relative order-2 md:order-1">
            <div className="relative group overflow-hidden border border-white/10 p-2">
              <img 
                src={artistImg} 
                alt="Calligraphy Artist" 
                className="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-1000 ease-in-out shadow-2xl"
              />
              <div className="absolute inset-0 border-[20px] border-[#1a2421]/20 pointer-events-none"></div>
            </div>
          </div>

          <div className="space-y-8 order-1 md:order-2">
            <h4 className="tracking-[0.5em] text-[10px] uppercase opacity-50">The Artist & The Craft</h4>
            <h2 className="text-5xl font-serif text-white leading-tight">
              Where Spirit <br /> Meets <span className="italic text-[#d4c5b3]">Ink</span>
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed font-light">
              By removing the traditional boundaries of a standard layout, we allow the scale of the art to speak. This piece represents the intersection of discipline and fluid emotion.
            </p>
            
            <div className="pt-4">
              <Link to="/portfolio" className="border-b border-[#d4c5b3]/30 pb-1 hover:opacity-60 transition-opacity text-[10px] uppercase tracking-[0.4em] text-[#d4c5b3]">
                  View Full Collection
              </Link>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}