import React from "react";
import { motion } from "framer-motion";
import centerArt from "../../assets/image1.jpeg";
import ikhlasArt from "../../assets/image3.jpeg";
import circleArt from "../../assets/image4 (1).png";


const artworks = [
  {
    id: 1,
    title: "Eternal cycle",
    image: circleArt,
    desc: 'Black ink on ivory paper',
  },
  {
    id: 2,
    title: "Ayatul Kursi",
    image: centerArt, 
    desc: "Handcrafted Gold Calligraphy",
  },
  {
    id: 3,
    title: "Surah Al-Ikhlas",
    image: ikhlasArt,
    desc: "Crimson ink with contemporary fluid strokes",
  },
];

export default function FeaturedWorks() {
  
  return (
    <section className="relative w-full py-10 pb-32 px-6 bg-[#1a2421]">
      <div className="max-w-6xl mx-auto relative z-10">
        {/* Title and Header */}
        <div className="mb-16 text-center">
          <motion.h2 className="text-4xl md:text-5xl font-serif text-white">
            Featured{" "}
            <span className="italic text-[#d4c5b3] font-light">Collection</span>
          </motion.h2>
        </div>

        {/* Artworks Grid - Smaller Box Size */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {artworks.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative group"
            >
              <div className="relative overflow-hidden rounded-sm border border-white/5">
                {/* Image Size Reduced here: h-[450px] */}
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-[450px] object-cover transition-transform duration-1000 group-hover:scale-105"
                />

                {/* Content Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-6">
                  <h3 className="text-xl font-serif text-white">
                    {item.title}
                  </h3>
                  <p className="text-[#d4c5b3] text-[10px] uppercase tracking-widest mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.desc}
                  </p>
                  {/* <button onClick={()=>{console.log('clicked')
                  dispatch(addToCart({
                    id:item.id,
                    name:item.title,
                  }))}}
                  className="mt-3 text-[10px] uppercase tracking-widest border border-white/30 px-3 py-1 text-white opacity-0 group-hover:opacity-100 transition-all hover:bg-white hover:text-black">
                    Add to cart
                  </button> */}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
