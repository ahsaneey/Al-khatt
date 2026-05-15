import React, { useState, useEffect } from "react";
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

// Floating ink particle
const InkParticle = ({ delay, x, y, size }) => (
  <motion.div
    className="absolute rounded-full pointer-events-none"
    style={{
      left: x,
      top: y,
      width: size,
      height: size,
      background: "radial-gradient(circle, rgba(212,197,179,0.1) 0%, transparent 70%)",
    }}
    animate={{
      opacity: [0, 0.5, 0],
      scale: [0, 1.5, 0],
      y: [0, -60, -120],
    }}
    transition={{
      duration: 6,
      delay: delay,
      repeat: Infinity,
      ease: "easeOut",
    }}
  />
);

const Categories = () => {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(1);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Auto-rotate categories every 6 seconds
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % categories.length);
    }, 10000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-[#1a2421]">

      {/* Background decorative elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/40 z-0" />

      {/* Floating particles */}
      {[0, 2, 4, 6, 8].map((delay, i) => (
        <InkParticle
          key={i}
          delay={delay + i * 1.2}
          x={`${15 + i * 18}%`}
          y={`${60 + Math.random() * 20}%`}
          size={30 + Math.random() * 50}
        />
      ))}

      {/* Section Header */}
      <div className="relative z-10 text-center mb-12 pt-10 px-4">
        <motion.p
          className="text-[#d4c5b3]/40 text-[10px] tracking-[0.5em] uppercase mb-4"
          initial={{ opacity: 0, letterSpacing: "0.1em" }}
          animate={isLoaded ? { opacity: 1, letterSpacing: "0.5em" } : {}}
          transition={{ duration: 1.2, delay: 0.2 }}
        >
          The Art of Sacred Strokes
        </motion.p>

        <motion.h2 
          initial={{ y: -30, opacity: 0, rotateX: -20 }}
          animate={isLoaded ? { y: 0, opacity: 1, rotateX: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl md:text-5xl font-serif text-white tracking-tight"
          style={{ perspective: "1000px" }}
        >
          Curated{" "}
          <motion.span 
            className="italic text-[#d4c5b3] font-light"
            initial={{ opacity: 0, y: 20 }}
            animate={isLoaded ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            Collections
          </motion.span>
        </motion.h2>

        {/* Decorative line */}
        <motion.div
          className="flex items-center justify-center gap-4 mt-6"
          initial={{ opacity: 0 }}
          animate={isLoaded ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
        >
          <motion.div
            className="h-px bg-[#d4c5b3]/20"
            initial={{ width: 0 }}
            animate={isLoaded ? { width: 60 } : {}}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          />
          <motion.div
            className="w-1.5 h-1.5 rotate-45 border border-[#d4c5b3]/30"
            initial={{ scale: 0, rotate: 0 }}
            animate={isLoaded ? { scale: 1, rotate: 45 } : {}}
            transition={{ duration: 0.5, delay: 1.1 }}
          />
          <motion.div
            className="h-px bg-[#d4c5b3]/20"
            initial={{ width: 0 }}
            animate={isLoaded ? { width: 60 } : {}}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          />
        </motion.div>
      </div>

      {/* Category Cards Slider */}
      <div className="relative z-10 flex items-center justify-center gap-4 md:gap-10 px-6 w-full max-w-7xl h-[450px]">
        {categories.map((cat, index) => {
          const isActive = index === activeIndex;
          const isLeft = index === (activeIndex - 1 + categories.length) % categories.length;
          const isRight = index === (activeIndex + 1) % categories.length;

          return (
            <motion.div
              key={cat.name}
              onClick={() => setActiveIndex(index)}
              onDoubleClick={() => navigate(`/product/${cat.name}`)}
              initial={{ opacity: 0, y: 60, scale: 0.8 }}
              animate={{
                opacity: isActive ? 1 : isLeft || isRight ? 0.4 : 0,
                scale: isActive ? 1 : isLeft || isRight ? 0.75 : 0.6,
                y: isActive ? 0 : isLeft || isRight ? 30 : 60,
                x: isLeft ? 20 : isRight ? -20 : 0,
                rotateY: isLeft ? 15 : isRight ? -15 : 0,
              }}
              transition={{ 
                type: "spring", 
                stiffness: 150, 
                damping: 20,
                delay: index * 0.1,
              }}
              whileHover={{ 
                scale: isActive ? 1.02 : 0.8,
                transition: { duration: 0.3 }
              }}
              className={`relative cursor-pointer w-full max-w-[320px] aspect-[3/4] rounded-[40px] border flex flex-col items-center justify-center transition-all duration-700 ${
                isActive 
                  ? 'bg-white/5 backdrop-blur-3xl border-[#d4c5b3]/20 shadow-[0_20px_50px_rgba(0,0,0,0.3)]' 
                  : 'bg-transparent border-white/5'
              }`}
              style={{ perspective: "1000px" }}
            >
              {/* Corner decorations */}
              {isActive && (
                <>
                  <motion.div
                    className="absolute top-6 left-6 w-8 h-8"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                  >
                    <div className="absolute top-0 left-0 w-full h-[1px] bg-[#d4c5b3]/40" />
                    <div className="absolute top-0 left-0 h-full w-[1px] bg-[#d4c5b3]/40" />
                  </motion.div>
                  <motion.div
                    className="absolute bottom-6 right-6 w-8 h-8"
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: 0.3 }}
                  >
                    <div className="absolute bottom-0 right-0 w-full h-[1px] bg-[#d4c5b3]/40" />
                    <div className="absolute bottom-0 right-0 h-full w-[1px] bg-[#d4c5b3]/40" />
                  </motion.div>
                </>
              )}

              <div className="text-center px-8">
                {/* Label with letter animation */}
                <motion.h3 
                  animate={{ 
                    letterSpacing: isActive ? "0.3em" : "0.1em",
                    color: isActive ? "#d4c5b3" : "#ffffff"
                  }}
                  transition={{ duration: 0.5 }}
                  className={`font-serif uppercase transition-all duration-500 ${
                    isActive ? 'text-2xl md:text-3xl' : 'text-sm md:text-base'
                  }`}
                >
                  {cat.label.split(" ").map((word, i) => (
                    <motion.span 
                      key={i} 
                      className="block"
                      initial={{ opacity: 0, y: 20 }}
                      animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0.5, y: 0 }}
                      transition={{ duration: 0.4, delay: i * 0.1 }}
                    >
                      {word}
                    </motion.span>
                  ))}
                </motion.h3>

                {/* Active content */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.4, delay: 0.2 }}
                      className="flex flex-col items-center"
                    >
                      <motion.div 
                        className="w-8 h-[1px] bg-[#d4c5b3]/40 my-6"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                      />

                      <motion.button
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(`/product/${cat.name}`);
                        }}
                        className="relative px-8 py-3 border border-[#d4c5b3]/30 text-[#d4c5b3] text-[10px] tracking-[0.3em] uppercase overflow-hidden group"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <motion.span
                          className="absolute inset-0 bg-[#d4c5b3]"
                          initial={{ x: "-100%" }}
                          whileHover={{ x: 0 }}
                          transition={{ duration: 0.4, ease: "easeInOut" }}
                        />
                        <span className="relative z-10 group-hover:text-[#1a2421] transition-colors duration-300">
                          View Gallery
                        </span>
                      </motion.button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Index number */}
              <motion.span
                className="absolute top-4 right-6 text-4xl font-serif text-white/5"
                animate={{ opacity: isActive ? 1 : 0.3 }}
              >
                0{index + 1}
              </motion.span>
            </motion.div>
          );
        })}
      </div>

      {/* Progress dots */}
      <div className="relative z-10 flex gap-3 mt-8">
        {categories.map((_, index) => (
          <motion.button
            key={index}
            onClick={() => setActiveIndex(index)}
            className="relative"
            whileHover={{ scale: 1.2 }}
            whileTap={{ scale: 0.9 }}
          >
            <motion.div
              className="h-1.5 rounded-full bg-[#d4c5b3]"
              animate={{
                width: index === activeIndex ? 32 : 8,
                opacity: index === activeIndex ? 1 : 0.3,
              }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </motion.button>
        ))}
      </div>

      {/* Details Footer */}
      <div className="relative z-10 mt-12 text-center max-w-sm px-8 min-h-[60px]">
        <AnimatePresence mode="wait">
          <motion.p
            key={activeIndex}
            initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
            transition={{ duration: 0.5 }}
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