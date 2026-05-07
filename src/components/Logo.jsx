import React from 'react';

const Logo = ({ className }) => (
  <svg 
    viewBox="0 0 160 120" 
    className={className} 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
  >
    {/*  الخط (Al-Khatt) */}
    <g 
      stroke="#d4c5b3" 
      strokeWidth="6" /* Kooduthal Bold aaki */
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      {/* Alif*/}
      <path d="M130 20V90" />
      
      {/* Lam  */}
      <path d="M100 20V90H130" />
      
      {/* Kha & Ta  */}
      <path 
        d="M35 55C35 35 75 35 85 55C85 75 35 85 15 80" 
        className="transition-all duration-500"
      />
      
      {/* Bold Nuqta  */}
      <rect 
        x="55" y="20" 
        width="10" height="10" 
        fill="#d4c5b3" 
        transform="rotate(45 60 25)" 
      />
    </g>

   
    
  </svg>
);

export default Logo;