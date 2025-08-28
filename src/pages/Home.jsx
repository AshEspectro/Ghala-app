import React from 'react'
import Navbar from '../components/NavBar.jsx'
import HomeSlider from '../components/HomeSlider.jsx'
import BannerSection from '../components/BannerSection.jsx'
import PopularMenu from '../components/PopularMenu.jsx'
import ServicesSection from '../components/ServiceSection.jsx'
import '../App.css'
import TestimonialSection from '../components/TestimonialSection.jsx'
import NewsSection from '../components/NewsSection.jsx'
import Footer from '../components/Footer.jsx'


const Home = () => {


    return (
        <div>
      <HomeSlider/>
      <BannerSection/>
      <PopularMenu/>
      <ServicesSection/>
      <TestimonialSection/>
      <NewsSection/>
      <Footer/>
      {/* Ajoutez d'autres sections ici si nécessaire */} 
    </div>
    );
};

export default Home;