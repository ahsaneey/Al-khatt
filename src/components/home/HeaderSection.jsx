import React, { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform, useSpring, useMotionValue, AnimatePresence } from "framer-motion";

// 3D Floating ink particle
const InkParticle3D = ({ delay, x, y, z, size, duration }) => (
  <motion.div
    className="absolute rounded-full pointer-events-none"
    style={{
      left: x,
      top: y,
      width: size,
      height: size,
      background: "radial-gradient(circle, rgba(212,197,179,0.2) 0%, transparent 70%)",
      transform: `translateZ(${z}px)`,
    }}
    initial={{ opacity: 0, scale: 0 }}
    animate={{
      opacity: [0, 0.5, 0],
      scale: [0, 1.2, 0],
      y: [0, -40, -80],
      rotateY: [0, 180, 360],
    }}
    transition={{
      duration: duration,
      delay: delay,
      repeat: Infinity,
      ease: "easeOut",
    }}
  />
);

// 3D Rotating calligraphy ring
const RotatingRing = ({ radius, duration, delay, strokeWidth = 1 }) => {
  return (
    <motion.div
      className="absolute inset-0 flex items-center justify-center"
      style={{ transformStyle: "preserve-3d" }}
      initial={{ rotateX: 90 }}
      animate={{ rotateX: 90, rotateZ: 360 }}
      transition={{ duration, delay, repeat: Infinity, ease: "linear" }}
    >
      <svg
        width={radius * 2}
        height={radius * 2}
        className="absolute"
        style={{ transform: `translateZ(0px)` }}
      >
        <circle
          cx={radius}
          cy={radius}
          r={radius - 10}
          fill="none"
          stroke="rgba(212, 197, 179, 0.15)"
          strokeWidth={strokeWidth}
          strokeDasharray="10 20"
        />
      </svg>
    </motion.div>
  );
};

// 3D Dervish silhouette stroke
const DervishStroke3D = ({ path, delay, duration, z = 0 }) => (
  <motion.path
    d={path}
    fill="none"
    stroke="rgba(212, 197, 179, 0.6)"
    strokeWidth="2"
    strokeLinecap="round"
    initial={{ pathLength: 0, opacity: 0 }}
    animate={{ pathLength: 1, opacity: 1 }}
    transition={{
      pathLength: { duration: duration, delay: delay, ease: "easeInOut" },
      opacity: { duration: 0.5, delay: delay },
    }}
    style={{ transform: `translateZ(${z}px)` }}
  />
);

const HeaderSection = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const containerRef = useRef(null);
  const { scrollY } = useScroll();

  // Smooth parallax with spring physics
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 500], [1, 1.1]);
  const smoothY = useSpring(y, { stiffness: 100, damping: 30 });
  const smoothOpacity = useSpring(opacity, { stiffness: 100, damping: 30 });

  // 3D Mouse tracking
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-300, 300], [8, -8]);
  const rotateY = useTransform(mouseX, [-300, 300], [-8, 8]);
  const smoothRotateX = useSpring(rotateX, { stiffness: 50, damping: 20 });
  const smoothRotateY = useSpring(rotateY, { stiffness: 50, damping: 20 });

  // 3D text depth
  const textZ = useMotionValue(0);
  const smoothTextZ = useSpring(textZ, { stiffness: 100, damping: 30 });

  useEffect(() => {
    setIsLoaded(true);

    const handleMouseMove = (e) => {
      const rect = containerRef.current?.getBoundingClientRect();
      if (rect) {
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        mouseX.set(e.clientX - centerX);
        mouseY.set(e.clientY - centerY);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // Container variants with 3D
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3, delayChildren: 0.5 },
    },
  };

  // 3D letter animation
  const letterVariants = {
    hidden: { 
      opacity: 0, 
      y: 60,
      rotateX: -40,
      z: -100,
    },
    visible: { 
      opacity: 1, 
      y: 0,
      rotateX: 0,
      z: 0,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, z: -50 },
    visible: { 
      opacity: 1, 
      y: 0, 
      z: 0,
      transition: { duration: 1, ease: "easeOut" } 
    },
  };

  // Dervish calligraphy paths (3D layers)
  const dervishPaths = [
    { path: "M200,80 Q180,60 170,80 Q160,100 165,120 Q170,140 185,150", delay: 0.5, duration: 2, z: 20 },
    { path: "M185,150 Q160,130 140,110 Q120,90 110,80", delay: 1, duration: 1.5, z: 40 },
    { path: "M185,150 Q210,130 230,110 Q250,90 260,80 Q270,70 280,65", delay: 1.2, duration: 1.8, z: 30 },
    { path: "M185,150 Q170,200 160,250 Q150,300 155,350 Q160,400 175,440 Q190,480 200,500", delay: 1.8, duration: 2.5, z: 10 },
    { path: "M185,150 Q200,200 210,250 Q220,300 225,350 Q230,400 240,440 Q250,480 260,500", delay: 2, duration: 2.5, z: 50 },
    { path: "M160,250 Q140,280 125,310 Q110,340 100,360", delay: 2.5, duration: 1.5, z: 60 },
    { path: "M225,350 Q250,380 270,410 Q285,435 290,450", delay: 3, duration: 1.2, z: 35 },
  ];

  // Floating particles config
  const particles = Array.from({ length: 15 }, (_, i) => ({
    id: i,
    delay: i * 0.5 + 2,
    x: `${20 + Math.random() * 60}%`,
    y: `${20 + Math.random() * 60}%`,
    z: Math.random() * 200 - 100,
    size: 15 + Math.random() * 30,
    duration: 5 + Math.random() * 5,
  }));

  return (
    <div
      ref={containerRef}
      className="relative flex flex-col items-center justify-center min-h-screen text-center px-4 overflow-hidden bg-black"
      style={{ perspective: "1200px", perspectiveOrigin: "50% 50%" }}
    >
      {/* Background with parallax zoom */}
      <motion.div
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          scale,
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.75), rgba(0, 0, 0, 0.75)), url('/src/assets/artst.jpg')`,
        }}
      />

      {/* 3D Scene Layer */}
      <motion.div
        className="absolute inset-0 z-[5] pointer-events-none"
        style={{
          transformStyle: "preserve-3d",
          rotateX: smoothRotateX,
          rotateY: smoothRotateY,
        }}
      >
        {/* 3D Rotating Rings */}
        <div className="absolute inset-0 flex items-center justify-center" style={{ transformStyle: "preserve-3d" }}>
          <RotatingRing radius={180} duration={20} delay={0} />
          <RotatingRing radius={220} duration={25} delay={2} strokeWidth={0.5} />
          <RotatingRing radius={260} duration={30} delay={4} strokeWidth={0.3} />
        </div>

        {/* 3D Dervish Calligraphy */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 400 600"
          preserveAspectRatio="xMidYMid slice"
          style={{ transformStyle: "preserve-3d" }}
        >
          {dervishPaths.map((stroke, i) => (
            <DervishStroke3D key={i} {...stroke} />
          ))}
        </svg>

        {/* 3D Floating Particles */}
        {particles.map((p) => (
          <InkParticle3D key={p.id} {...p} />
        ))}
      </motion.div>

      {/* Main Content with 3D depth */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate={isLoaded ? "visible" : "hidden"}
        style={{ 
          y: smoothY, 
          opacity: smoothOpacity,
          transformStyle: "preserve-3d",
        }}
        className="relative z-10"
      >
        {/* 3D Title with per-letter depth */}
        <div className="inline-block relative mb-6" style={{ transformStyle: "preserve-3d" }}>
          <motion.h1 
            className="text-7xl md:text-9xl font-serif text-white italic font-light tracking-tighter"
            style={{ transformStyle: "preserve-3d" }}
          >
            {"Al-Khatt".split("").map((char, i) => (
              <motion.span
                key={i}
                variants={letterVariants}
                className="inline-block"
                style={{ 
                  transformOrigin: "bottom center",
                  transformStyle: "preserve-3d",
                  textShadow: "0 10px 30px rgba(0,0,0,0.5)",
                }}
                whileHover={{
                  z: 50,
                  rotateX: -10,
                  transition: { type: "spring", stiffness: 300 }
                }}
              >
                {char === " " ? " " : char}
              </motion.span>
            ))}
          </motion.h1>

          {/* Animated underline with 3D depth */}
          <svg
            viewBox="0 0 500 50"
            className="absolute -bottom-4 left-0 w-full pointer-events-none overflow-visible"
            style={{ transform: "translateZ(30px)" }}
          >
            <defs>
              <linearGradient id="inkGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="rgba(212,197,179,0)" />
                <stop offset="20%" stopColor="rgba(212,197,179,0.8)" />
                <stop offset="50%" stopColor="rgba(212,197,179,1)" />
                <stop offset="80%" stopColor="rgba(212,197,179,0.8)" />
                <stop offset="100%" stopColor="rgba(212,197,179,0)" />
              </linearGradient>
            </defs>

            <motion.path
              d="M20,30 Q120,5 250,25 T480,20"
              fill="none"
              stroke="url(#inkGradient)"
              strokeWidth="2.5"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: isLoaded ? 1 : 0 }}
              transition={{ duration: 2.5, delay: 1.2, ease: "easeInOut" }}
            />

            {/* 3D Ink drop */}
            <motion.circle
              cx="250"
              cy="25"
              r="0"
              fill="#d4c5b3"
              initial={{ r: 0, opacity: 0 }}
              animate={{ 
                r: [0, 3, 2.5], 
                opacity: [0, 0.6, 0.4],
                y: [0, 15, 20],
              }}
              transition={{ 
                duration: 1.5, 
                delay: 3.5,
                ease: "easeOut",
              }}
              style={{ transform: "translateZ(20px)" }}
            />
          </svg>
        </div>

        {/* Tagline with 3D depth */}
        <motion.p 
          variants={itemVariants}
          className="text-gray-400 italic mb-10 max-w-lg mx-auto text-sm md:text-lg tracking-[0.4em] font-extralight uppercase"
          style={{ transform: "translateZ(20px)" }}
        >
          "Beautiful words, transformed into art you can keep."
        </motion.p>

        {/* 3D Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="absolute left-1/2 -bottom-24 -translate-x-1/2"
          style={{ transformStyle: "preserve-3d", transform: "translateZ(40px)" }}
        >
          <motion.div
            className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            style={{ transform: "translateZ(20px)" }}
          >
            <motion.div
              className="w-1.5 h-1.5 bg-white/60 rounded-full"
              animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
          <p className="text-white/40 text-xs mt-2 tracking-widest uppercase">Scroll</p>
        </motion.div>
      </motion.div>

      {/* Vignette overlay */}
      <div 
        className="absolute inset-0 z-[15] pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 0%, rgba(0,0,0,0.4) 100%)",
        }}
      />
    </div>
  );
};

export default HeaderSection;