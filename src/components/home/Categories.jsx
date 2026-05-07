import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  {
    name: "quran",
    label: "Quran Verse",
    description: "Sacred script captured in gold leaf and traditional charcoal ink.",
  },
  {
    name: "alphabet",
    label: "Alphabet Designs",
    description: "Modern, minimalist interpretations of classical Arabic letterforms.",
  },
  {
    name: "custom",
    label: "Customized Names",
    description: "Bespoke calligraphy tailored to your unique identity and space.",
  },
];

const Categories = () => {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(1);

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#1a2421]">
      
      {/* 1. Static Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/40 z-0" />

      {/* 2. HEADER CONTENT */}
      <div className="relative z-10 text-center mb-12 pt-10 px-4">
        <motion.h2 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-4xl md:text-5xl font-serif text-white tracking-tight"
        >
          Curated <span className="italic text-[#d4c5b3] font-light">Collections</span>
        </motion.h2>
        <p className="mt-4 text-gray-500 text-[9px] md:text-xs tracking-[0.5em] uppercase opacity-70">
          The Art of Scared Strokes
        </p>
      </div>

      {/* 3. TYPOGRAPHY SLIDER */}
      <div className="relative z-10 flex items-center justify-center gap-4 md:gap-10 px-6 w-full max-w-7xl h-[450px]">
        {categories.map((cat, index) => {
          const isActive = index === activeIndex;

          return (
            <motion.div
              key={cat.name}
              onClick={() => setActiveIndex(index)}
              onDoubleClick={() => navigate(`/product/${cat.name}`)}
              animate={{
                scale: isActive ? 1 : 0.8,
                opacity: isActive ? 1 : 0.3,
                y: isActive ? 0 : 20,
              }}
              transition={{ type: "spring", stiffness: 150, damping: 20 }}
              // IMAGE നീക്കം ചെയ്തു, പകരം വെറും Text Focus ഉള്ള കാർഡ്
              className={`relative cursor-pointer w-full max-w-[320px] aspect-[3/4] rounded-[40px] border border-white/5 flex flex-col items-center justify-center transition-all duration-700 ${
                isActive ? 'bg-white/5 backdrop-blur-3xl border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.3)]' : 'bg-transparent'
              }`}
            >
              {/* Typography Label */}
              <div className="text-center px-8">
                <motion.h3 
                  animate={{ 
                    letterSpacing: isActive ? "0.3em" : "0.1em",
                    color: isActive ? "#d4c5b3" : "#ffffff"
                  }}
                  className={`font-serif uppercase transition-all duration-500 ${
                    isActive ? 'text-2xl md:text-3xl' : 'text-sm md:text-base'
                  }`}
                >
                  {cat.label.split(" ").map((word, i) => (
                    <span key={i} className="block">{word}</span>
                  ))}
                </motion.h3>

                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="flex flex-col items-center"
                  >
                    <div className="w-8 h-[1px] bg-[#d4c5b3]/40 my-6" />
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/product/${cat.name}`);
                      }}
                      className="text-[9px] text-white/60 tracking-[0.3em] uppercase hover:text-[#d4c5b3] transition-colors"
                    >
                      View Gallery
                    </button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 4. DETAILS FOOTER */}
      <div className="relative z-10 mt-12 text-center max-w-sm px-8 min-h-[60px]">
        <AnimatePresence mode="wait">
          <motion.p
            key={activeIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-gray-500 text-[11px] md:text-xs tracking-widest font-light leading-relaxed uppercase"
          >
            {categories[activeIndex].description}
          </motion.p>
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Categories;