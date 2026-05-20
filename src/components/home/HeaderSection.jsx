import React, { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";



const HeaderSection = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const { scrollY } = useScroll();

  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 1.1]); // Subtle zoom on scroll

  useEffect(() => {
    setIsLoaded(true);
  }, []);


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3, delayChildren: 0.5 },

    },

  };


  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 1, ease: "easeOut" } },

  };


  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen text-center px-4 overflow-hidden bg-black">
      {/* Background with subtle parallax zoom */}

      <motion.div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          scale,
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.75)), url('/src/assets/artst.jpg')`,

        }}

      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isLoaded ? "visible" : "hidden"}
        style={{ y, opacity }}
        className="relative z-10"
      >

        <div className="inline-block relative mb-6">

          <motion.h1
            variants={itemVariants}
            className="text-7xl md:text-9xl font-serif text-white italic font-light tracking-tighter"
          >
            Al-Khatt
          </motion.h1>

          <svg
            viewBox="0 0 500 50"
            className="absolute -bottom-4 left-0 w-full pointer-events-none"
          >

            <motion.path
              d="M20,30 Q120,5 250,25 T480,20"
              fill="none"
              stroke="#d4c5b3"
              strokeWidth="1.5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: isLoaded ? 1 : 0, opacity: 1 }}
              transition={{ duration: 2, delay: 1.2, ease: "easeInOut" }}
            />
          </svg>
        </div>

        <motion.p

          variants={itemVariants}
          className="text-gray-400 italic mb-10 max-w-lg mx-auto text-sm md:text-lg tracking-[0.4em] font-extralight uppercase"
        >
          “Beautiful words, transformed into art you can keep.”

        </motion.p>



     

        <motion.div

          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="absolute left-1/2 -bottom-24 -translate-x-1/2"

        >
          <div className="w-[1px] h-16 bg-gradient-to-b from-[#d4c5b3] to-transparent" />
        </motion.div>
      </motion.div>
    </div>

  );

};



export default HeaderSection;