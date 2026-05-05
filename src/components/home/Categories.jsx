import React from "react";

import centerArt from "../../assets/image1.jpeg";
import ikhlasArt from "../../assets/image3.jpeg";
import circleArt from "../../assets/image4 (1).png";

const categories=[
    {
        name:'Quran',
        label:'Quran verse',
        image:centerArt,
    },
     {
        name:'Albhabet',
        label:'Albhabet Designs',
        image:circleArt,
    },
     {
        name:'custom',
        label:'customized Names',
        image:ikhlasArt,
    }, 
];
const Categories=({setSelectedCategory})=>{
    return(
        <section className="bg-[#1a2421] px-6 py-20">
      <div className="max-w-6xl mx-auto">

        <h2 className="text-center text-4xl text-white font-serif mb-12">
          Explore Categories
        </h2>

        <div className="grid md:grid-cols-3 gap-6">

          {categories.map((cat) => (
            <div
              key={cat.name}
              onClick={() => setSelectedCategory(cat.name)}
              className="relative cursor-pointer group overflow-hidden border border-white/10"
            >
              <img
                src={cat.image}
                className="w-full h-64 object-cover group-hover:scale-105 transition duration-700"
              />

              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <h3 className="text-white text-xl font-serif">
                  {cat.label}
                </h3>
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Categories;

