import React from "react";
import { motion } from "framer-motion";
import { Paintbrush } from "lucide-react";
import { useNavigate } from "react-router-dom"; // useNavigate ഇംപോർട്ട് ചെയ്യുക

const FloatingCustomButton = () => {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, duration: 0.5 }}
      className="fixed bottom-8 right-8 z-[100]"
    >
      <button
        onClick={() => navigate("/contact")} // നിന്റെ കോൺടാക്റ്റ് പേജിന്റെ പാത്ത് ഇവിടെ നൽകുക
        className="group relative flex items-center gap-3 bg-[#d4c5b3] text-[#0d1110] p-4 rounded-full shadow-[0_10px_30px_rgba(212,197,179,0.3)] hover:pr-8 transition-all duration-500 ease-in-out"
      >
        <Paintbrush size={24} strokeWidth={1.5} className="group-hover:rotate-12 transition-transform duration-300" />

        <span className="max-w-0 overflow-hidden group-hover:max-w-[200px] transition-all duration-500 ease-in-out whitespace-nowrap text-[10px] font-bold tracking-[0.2em] uppercase">
          Custom Order
        </span>

        <div className="absolute inset-0 rounded-full bg-[#d4c5b3] blur-md opacity-20 group-hover:opacity-40 transition-opacity" />
      </button>
    </motion.div>
  );
};

export default FloatingCustomButton;