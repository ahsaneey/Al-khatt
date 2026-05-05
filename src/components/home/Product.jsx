import React from "react";
import { motion } from "framer-motion";


// 🔁 You can move this to /constants later
import centerArt from "../../assets/image1.jpeg";
import ikhlasArt from "../../assets/image3.jpeg";
import circleArt from "../../assets/image4 (1).png";

const allProducts = [
  {
    id: 1,
    title: "Ayatul Kursi",
    image: centerArt,
    desc: "Gold calligraphy",
    category: "Quran",
    price: 500,
  },
  {
    id: 2,
    title: "Surah Al-Ikhlas",
    image: ikhlasArt,
    desc: "Crimson ink",
    category: "Quran",
    price: 450,
  },
  {
    id: 3,
    title: "Arabic Letter Art",
    image: circleArt,
    desc: "Modern alphabet",
    category: "Alphabet",
    price: 400,
  },
  {
    id: 4,
    title: "Custom Name Art",
    image: centerArt,
    desc: "Personalized",
    category: "Custom",
    price: 700,
  },
];

export default function Product({ selectedCategory }) {


  // 🔥 Filter
  const filtered =
    selectedCategory === "All"
      ? allProducts
      : allProducts.filter(p => p.category === selectedCategory);

  return (
    <section className="bg-[#1a2421] px-6 pb-24">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-3xl md:text-4xl font-serif text-white mb-10 text-center">
          {selectedCategory === "All" ? "All Works" : selectedCategory}
        </h2>

        {filtered.length === 0 ? (
          <p className="text-center text-gray-400">No items in this category</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filtered.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="relative group"
              >
                <div className="overflow-hidden border border-white/10">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-[420px] object-cover group-hover:scale-105 transition duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-5">
                    <h3 className="text-white font-serif text-lg">
                      {item.title}
                    </h3>

                    <p className="text-[#d4c5b3] text-xs uppercase tracking-widest mt-1 opacity-0 group-hover:opacity-100 transition">
                      {item.desc}
                    </p>

                    
                    
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}