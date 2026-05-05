import React, { useEffect, useState } from "react";

const HeaderSection = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Triggers the animation shortly after the component mounts
    setIsLoaded(true);
  }, []);

  return (
    <div
      className="relative flex flex-col items-center justify-center min-h-screen text-center px-4 bg-cover bg-center bg-fixed"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url('/src/assets/artst.jpg')`,
      }}
    >
      <div className="relative z-10">
        {/* Main Title with a different, more elegant style */}
        <div className="inline-block relative mb-6">
          <h1 className="text-7xl md:text-9xl font-serif text-white  italic font-light">
            Al-Khatt
          </h1>

          {/* SVG Animated Brush Stroke */}
          <svg
            viewBox="0 0 500 50"
             className="absolute -bottom-4 left-0 w-full pointer-events-none"
          >
            <path
               d="M20,30 Q120,5 250,25 T480,20"
               fill="none"
               stroke="#ffffff"
               strokeWidth="2"
               strokeLinecap="round"
               strokeLinejoin="round"
               style={{
                 strokeDasharray: 600,
                 strokeDashoffset: isLoaded ? 0 : 600,
                 transition: "stroke-dashoffset 2.5s ease-in-out",
           }}
            />
          </svg>
        </div>

        <p className="text-gray-300 italic mb-7 max-w-m mx-auto text-lg tracking-widest font-extralight uppercase">
          “Beautiful words, transformed into art you can keep.”
        </p>
      </div>
      {/* <FeaturedWorks/> */}
    </div>
  );
};

export default HeaderSection;
