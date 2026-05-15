import React, { useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform, AnimatePresence } from "framer-motion";
import centerArt from "../../assets/image1.jpeg";
import ikhlasArt from "../../assets/image3.jpeg";
import circleArt from "../../assets/image4 (1).png";

const artworks = [
  {
    id: 1,
    title: "Eternal Cycle",
    image: circleArt,
    desc: "Black ink on ivory paper",
    style: "Thuluth",
  },
  {
    id: 2,
    title: "Ayatul Kursi",
    image: centerArt,
    desc: "Handcrafted Gold Calligraphy",
    style: "Naskh",
  },
  {
    id: 3,
    title: "Surah Al-Ikhlas",
    image: ikhlasArt,
    desc: "Crimson ink with contemporary fluid strokes",
    style: "Diwani",
  },
];

// Ink reveal overlay component
const InkReveal = ({ isInView, delay }) => (
  <motion.div
    className="absolute inset-0 bg-[#1a2421] z-20"
    initial={{ scaleY: 1 }}
    animate={isInView ? { scaleY: 0 } : {}}
    transition={{
      duration: 1.2,
      delay: delay,
      ease: [0.22, 1, 0.36, 1],
    }}
    style={{ transformOrigin: "top" }}
  />
);

// Floating ink particle
const InkParticle = ({ delay, x, y, size }) => (
  <motion.div
    className="absolute rounded-full pointer-events-none z-0"
    style={{
      left: x,
      top: y,
      width: size,
      height: size,
      background: "radial-gradient(circle, rgba(212,197,179,0.08) 0%, transparent 70%)",
    }}
    initial={{ opacity: 0, scale: 0 }}
    animate={{
      opacity: [0, 0.4, 0],
      scale: [0, 1, 0.5],
      y: [0, -30, -60],
    }}
    transition={{
      duration: 5,
      delay: delay,
      repeat: Infinity,
      ease: "easeOut",
    }}
  />
);

// Individual artwork card
const ArtworkCard = ({ item, index }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, margin: "-80px" });
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = cardRef.current.getBoundingClientRect();
    setMousePosition({
      x: (e.clientX - rect.left - rect.width / 2) / 20,
      y: (e.clientY - rect.top - rect.height / 2) / 20,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      className="relative group cursor-pointer"
      initial={{ opacity: 0, y: 60, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        duration: 0.9,
        delay: index * 0.2,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setMousePosition({ x: 0, y: 0 });
      }}
      onMouseMove={handleMouseMove}
    >
      {/* Outer frame decoration */}
      <motion.div
        className="absolute -inset-3 border border-[#d4c5b3]/0 group-hover:border-[#d4c5b3]/20 transition-all duration-700"
        animate={isHovered ? { scale: 1.02 } : { scale: 1 }}
      />

      <div className="relative overflow-hidden rounded-sm border border-white/5 bg-[#1a2421]">
        {/* Ink reveal overlay */}
        <InkReveal isInView={isInView} delay={0.3 + index * 0.2} />

        {/* Image with parallax tilt */}
        <motion.div
          className="relative"
          animate={{
            x: mousePosition.x,
            y: mousePosition.y,
          }}
          transition={{ type: "spring", stiffness: 150, damping: 20 }}
        >
          <motion.img
            src={item.image}
            alt={item.title}
            className="w-full h-[450px] object-cover"
            initial={{ scale: 1.2, filter: "blur(10px)" }}
            animate={isInView ? { scale: 1, filter: "blur(0px)" } : {}}
            transition={{
              duration: 1.5,
              delay: 0.5 + index * 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          />

          {/* Hover zoom */}
          <motion.div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${item.image})` }}
            animate={{ scale: isHovered ? 1.1 : 1 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>

        {/* Gradient overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"
          animate={{ opacity: isHovered ? 1 : 0.7 }}
          transition={{ duration: 0.5 }}
        />

        {/* Ink wash overlay on hover */}
        <motion.div
          className="absolute inset-0 bg-[#d4c5b3]/5"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        />

        {/* Corner decorations */}
        <motion.div
          className="absolute top-4 left-4 w-8 h-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="absolute top-0 left-0 w-full h-[1px] bg-[#d4c5b3]/50" />
          <div className="absolute top-0 left-0 h-full w-[1px] bg-[#d4c5b3]/50" />
        </motion.div>

        <motion.div
          className="absolute bottom-4 right-4 w-8 h-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="absolute bottom-0 right-0 w-full h-[1px] bg-[#d4c5b3]/50" />
          <div className="absolute bottom-0 right-0 h-full w-[1px] bg-[#d4c5b3]/50" />
        </motion.div>

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-6 z-10">
          {/* Style tag */}
          <motion.p
            className="text-[#d4c5b3]/60 text-[9px] uppercase tracking-[0.4em] mb-2"
            initial={{ opacity: 0, y: 10 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.8 + index * 0.2 }}
          >
            {item.style}
          </motion.p>

          {/* Title */}
          <motion.h3
            className="text-2xl font-serif text-white italic mb-1"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.9 + index * 0.2 }}
          >
            {item.title}
          </motion.h3>

          {/* Description with reveal */}
          <motion.div
            className="overflow-hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: isHovered ? "auto" : 0,
              opacity: isHovered ? 1 : 0,
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <p className="text-[#d4c5b3] text-[10px] uppercase tracking-[0.3em] pt-2 border-t border-[#d4c5b3]/20">
              {item.desc}
            </p>
          </motion.div>

          {/* Animated underline */}
          <motion.div
            className="h-[1px] bg-[#d4c5b3]/40 mt-3"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: isHovered ? 1 : 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            style={{ transformOrigin: "left" }}
          />
        </div>


      </div>
    </motion.div>
  );
};

export default function FeaturedWorks() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const headerY = useTransform(scrollYProgress, [0, 0.3], [60, 0]);
  const headerOpacity = useTransform(scrollYProgress, [0, 0.2], [0, 1]);

  // Title letter animation
  const titleVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.04, delayChildren: 0.2 },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 30, rotateX: -40 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { type: "spring", stiffness: 100, damping: 12 },
    },
  };

  const titleText = "Al-khatt";
  const subtitleText = "Archives";

  return (
    <section ref={sectionRef} className="relative w-full py-24 pb-40 px-6 bg-[#1a2421] overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Subtle texture */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M11 18c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm48 25c3.866 0 7-3.134 7-7s-3.134-7-7-7-7 3.134-7 7 3.134 7 7 7zm-43-7c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm63 31c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM34 90c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zm56-76c1.657 0 3-1.343 3-3s-1.343-3-3-3-3 1.343-3 3 1.343 3 3 3zM12 86c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm28-65c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm23-11c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-6 60c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm29 22c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zM32 63c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm57-13c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm-9-21c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM60 91c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM35 41c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2zM12 60c1.105 0 2-.895 2-2s-.895-2-2-2-2 .895-2 2 .895 2 2 2z' fill='%23d4c5b3' fill-opacity='1' fill-rule='evenodd'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Floating particles */}
        {[0, 3, 6, 9, 12].map((delay, i) => (
          <InkParticle
            key={i}
            delay={delay}
            x={`${10 + i * 20}%`}
            y={`${70 + Math.random() * 20}%`}
            size={40 + Math.random() * 60}
          />
        ))}
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Title and Header */}
        <motion.div
          className="mb-20 text-center"
          style={{ y: headerY, opacity: headerOpacity }}
        >
          <motion.p
            className="text-[#d4c5b3]/40 text-[10px] tracking-[0.5em] uppercase mb-6"
            initial={{ opacity: 0, letterSpacing: "0.1em" }}
            animate={isInView ? { opacity: 1, letterSpacing: "0.5em" } : {}}
            transition={{ duration: 1.2, delay: 0.1 }}
          >
            Featured Collection
          </motion.p>

          <motion.h2
            className="text-4xl md:text-6xl font-serif text-white"
            variants={titleVariants}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            style={{ perspective: "1000px" }}
          >
            {titleText.split("").map((char, i) => (
              <motion.span
                key={i}
                variants={letterVariants}
                className="inline-block"
                style={{ transformOrigin: "bottom center" }}
              >
                {char === " " ? "\u00A0" : char}
              </motion.span>
            ))}
            <span className="inline-block mx-2" />
            <motion.span
              variants={letterVariants}
              className="inline-block italic text-[#d4c5b3] font-light"
              style={{ transformOrigin: "bottom center" }}
            >
              {subtitleText.split("").map((char, i) => (
                <motion.span key={i} className="inline-block">
                  {char}
                </motion.span>
              ))}
            </motion.span>
          </motion.h2>

          {/* Decorative divider */}
          <motion.div
            className="flex items-center justify-center gap-4 mt-8"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.8 }}
          >
            <motion.div
              className="h-[1px] bg-[#d4c5b3]/20"
              initial={{ width: 0 }}
              animate={isInView ? { width: 80 } : {}}
              transition={{ duration: 1, delay: 1, ease: "easeOut" }}
            />
            <motion.div
              className="w-2 h-2 rotate-45 border border-[#d4c5b3]/30"
              initial={{ scale: 0, rotate: 0 }}
              animate={isInView ? { scale: 1, rotate: 45 } : {}}
              transition={{ duration: 0.5, delay: 1.3 }}
            />
            <motion.div
              className="h-[1px] bg-[#d4c5b3]/20"
              initial={{ width: 0 }}
              animate={isInView ? { width: 80 } : {}}
              transition={{ duration: 1, delay: 1, ease: "easeOut" }}
            />
          </motion.div>
        </motion.div>

        {/* Artworks Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {artworks.map((item, index) => (
            <ArtworkCard key={item.id} item={item} index={index} />
          ))}
        </div>


      </div>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to top, #1a2421, transparent)",
        }}
      />
    </section>
  );
}