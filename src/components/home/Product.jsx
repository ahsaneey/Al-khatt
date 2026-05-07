import React from "react";
import { motion } from "framer-motion";


// 🔁 You can move this to /constants later
import centerArt from "../../assets/image1.jpeg";
import ikhlasArt from "../../assets/image3.jpeg";
import circleArt from "../../assets/image4 (1).png";
import { useParams } from "react-router-dom";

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

export default function Product() {
    const {category}=useParams();

  const filtered =
      allProducts.filter(item => item.category === category);

  return (
    <div className="bg-[#1a2421] min-h-screen p-6 text-white">


      <div className="grid md:grid-cols-3 gap-6">
        {filtered.map(item => (
          <div key={item.id}>
            <img src={item.image} />
            <p>{item.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}