import React, { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import artistImg from "../assets/image2.jpeg";

// Floating ink drop component
const InkDrop = ({ delay, x, size }) => (
  <motion.div
    className="absolute rounded-full pointer-events-none"
    style={{
      left: x,
      bottom: "10%",
      width: size,
      height: size,
      background: "radial-gradient(circle, rgba(212,197,179,0.2) 0%, transparent 70%)",
    }}
    initial={{ opacity: 0, y: 0 }}
    animate={{
      opacity: [0, 0.5, 0],
      y: [0, -100, -200],
      scale: [0.5, 1.2, 0.8],
    }}
    transition={{
      duration: 6,
      delay: delay,
      repeat: Infinity,
      ease: "easeOut",
    }}
  />
);

// Decorative calligraphy stroke
const DecorativeStroke = ({ path, delay }) => (
  <motion.path
    d={path}
    fill="none"
    stroke="rgba(212, 197, 179, 0.06)"
    strokeWidth="1"
    strokeLinecap="round"
    initial={{ pathLength: 0, opacity: 0 }}
    animate={{ pathLength: 1, opacity: 1 }}
    transition={{
      pathLength: { duration: 3, delay: delay, ease: "easeInOut" },
      opacity: { duration: 0.5, delay: delay },
    }}
  />
);

export default function AboutPage() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Parallax transforms
  const imageY = useTransform(scrollYProgress, [0, 1], [80, -80]);
  const textY = useTransform(scrollYProgress, [0, 1], [40, -40]);
  const decorRotate = useTransform(scrollYProgress, [0, 1], [0, 15]);

  // Letter animation for title
  const titleWords = ["Where", "Spirit", "Meets"];
  const titleVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  };

  const wordVariants = {
    hidden: { 
      opacity: 0, 
      y: 40, 
      rotateX: -30 
    },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { type: "spring", stiffness: 80, damping: 15 },
    },
  };

  // Decorative paths
  const decorPaths = [
    "M0,100 Q150,50 300,120 T600,80",
    "M50,300 Q200,250 350,320 T650,280",
    "M100,500 Q250,450 400,520 T700,480",
  ];

  return (
    <div className="w-full min-h-screen bg-[#1a2421] text-[#d4c5b3] font-light overflow-hidden relative">
      {/* Background decorative calligraphy */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
        viewBox="0 0 800 600"
        preserveAspectRatio="xMidYMid slice"
      >
        {decorPaths.map((path, i) => (
          <DecorativeStroke key={i} path={path} delay={0.5 + i * 0.4} />
        ))}
      </svg>

      {/* Floating ink drops */}
      {[0, 2, 4, 6, 8].map((delay, i) => (
        <InkDrop
          key={i}
          delay={delay + i * 1.2}
          x={`${15 + i * 18}%`}
          size={30 + Math.random() * 50}
        />
      ))}

      {/* Subtle vignette */}
      <div
        className="absolute inset-0 pointer-events-none z-[1]"
        style={{
          background: "radial-gradient(ellipse at center, transparent 30%, rgba(26,36,33,0.6) 100%)",
        }}
      />

      <section ref={sectionRef} className="px-6 py-20 relative z-10">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

          {/* IMAGE SIDE */}
          <motion.div
            className="relative order-2 md:order-1"
            style={{ y: imageY }}
          >
            {/* Outer frame decoration */}
            <motion.div
              className="absolute -inset-4 border border-[#d4c5b3]/10 pointer-events-none"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            />

            <motion.div
              className="absolute -inset-8 border border-[#d4c5b3]/5 pointer-events-none"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            />

            <div className="relative group overflow-hidden border border-white/10 p-2">
              {/* Ink reveal overlay */}
              <motion.div
                className="absolute inset-0 bg-[#1a2421] z-10"
                initial={{ scaleX: 1 }}
                animate={isInView ? { scaleX: 0 } : {}}
                transition={{ duration: 1.5, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "right" }}
              />

              {/* ============================================ */}
              {/* IMAGE: BLACK & WHITE → COLOR ON HOVER */}
              {/* ============================================ */}
              {/* 
                Default: grayscale (black & white)
                Hover: original color

                PUT YOUR PICTURE HERE:
                1. Save your image in: src/assets/image2.jpeg
                2. Or change the import at the top:
                   import artistImg from "../assets/YOUR-IMAGE.jpg";
              */}
              <motion.img
                src={artistImg}
                alt="Calligraphy Artist"
                className="w-full h-auto object-cover shadow-2xl"
                initial={{ scale: 1.2, filter: "blur(15px)" }}
                animate={isInView ? { scale: 1, filter: "blur(0px)" } : {}}
                transition={{ duration: 1.8, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
              {/* ============================================ */}

              {/* Inner border overlay */}
              <div className="absolute inset-0 border-[20px] border-[#1a2421]/20 pointer-events-none" />

              {/* Corner accents */}
              <motion.div
                className="absolute top-6 left-6 w-12 h-12 border-t border-l border-[#d4c5b3]/40"
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 1.2 }}
              />
              <motion.div
                className="absolute bottom-6 right-6 w-12 h-12 border-b border-r border-[#d4c5b3]/40"
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 1.4 }}
              />
            </div>

            {/* Rotating decorative element */}
            <motion.div
              className="absolute -bottom-8 -right-8 w-24 h-24 border border-[#d4c5b3]/10"
              style={{ rotate: decorRotate }}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 1.6 }}
            />
          </motion.div>

          {/* TEXT SIDE */}
          <motion.div className="space-y-8 order-1 md:order-2" style={{ y: textY }}>
            {/* Label */}
            <motion.div
              className="overflow-hidden"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <motion.h4
                className="tracking-[0.5em] text-[10px] uppercase opacity-50"
                initial={{ y: 20 }}
                animate={isInView ? { y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              >
                The Artist & The Craft
              </motion.h4>
            </motion.div>

            {/* Animated title */}
            <motion.h2
              className="text-5xl md:text-6xl font-serif text-white leading-tight"
              variants={titleVariants}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              style={{ perspective: "1000px" }}
            >
              {titleWords.map((word, i) => (
                <motion.span
                  key={i}
                  variants={wordVariants}
                  className="inline-block mr-[0.25em]"
                  style={{ transformOrigin: "bottom center" }}
                >
                  {word}
                </motion.span>
              ))}
              <br />
              <motion.span
                variants={wordVariants}
                className="inline-block italic text-[#d4c5b3]"
                style={{ transformOrigin: "bottom center" }}
              >
                Ink
              </motion.span>
            </motion.h2>

            {/* Decorative line */}
            <motion.div
              className="flex items-center gap-4"
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
            >
              <motion.div
                className="h-[1px] bg-[#d4c5b3]/30"
                initial={{ width: 0 }}
                animate={isInView ? { width: 60 } : {}}
                transition={{ duration: 1, delay: 0.9, ease: "easeOut" }}
              />
              <motion.div
                className="w-1.5 h-1.5 rotate-45 border border-[#d4c5b3]/40"
                initial={{ scale: 0, rotate: 0 }}
                animate={isInView ? { scale: 1, rotate: 45 } : {}}
                transition={{ duration: 0.5, delay: 1.2 }}
              />
            </motion.div>

            {/* Description */}
            <motion.p
              className="text-gray-400 text-lg leading-relaxed font-light max-w-lg"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
            >
              By removing the traditional boundaries of a standard layout, we allow the scale of the art to speak. This piece represents the intersection of discipline and fluid emotion.
            </motion.p>

            {/* Additional content */}
            <motion.div
              className="pt-4 border-t border-white/5"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 1.3 }}
            >
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                Every stroke is deliberate. Every curve carries centuries of tradition. 
                In the silence between the ink and the paper, we find the soul of the art.
              </p>

              {/* CTA Button */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.6, delay: 1.6 }}
              >
                
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Bottom decorative wave */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 1, delay: 1.5 }}
      >
        <svg viewBox="0 0 1440 120" className="w-full h-full" preserveAspectRatio="none">
          <motion.path
            d="M0,60 C360,120 720,0 1080,60 C1260,90 1380,80 1440,60 L1440,120 L0,120 Z"
            fill="rgba(212, 197, 179, 0.02)"
            initial={{ d: "M0,120 L1440,120 L1440,120 L0,120 Z" }}
            animate={isInView ? { d: "M0,60 C360,120 720,0 1080,60 C1260,90 1380,80 1440,60 L1440,120 L0,120 Z" } : {}}
            transition={{ duration: 2, delay: 1.8, ease: "easeOut" }}
          />
        </svg>
      </motion.div>
    </div>
  );
}