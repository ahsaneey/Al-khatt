import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import HeaderSection from '../components/home/HeaderSection';
import About from './About';
import FeaturedWorks from '../components/home/FeaturedWorks';
import Categories from '../components/home/Categories';
import Product from '../components/home/Product';

const Home = () => {
  const [selectedCategory,setSelectedCategory]=useState("All")


  return (
   <>
   <HeaderSection/>
    <About/>
    <FeaturedWorks/>
    <Categories setSelectedCategory={setSelectedCategory}/>
    <Product selectedCategory={selectedCategory}/>
   
   </>
  );
};

export default Home;