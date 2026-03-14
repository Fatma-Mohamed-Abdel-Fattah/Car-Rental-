import React from 'react'
import NavBar from '../NavBar/NavBar.jsx'
import Hero from '../Hero/Hero.jsx'
import RentalDeals from '../RentalDeals/RentalDeals.jsx'
import Steps from '../Steps/Steps.jsx'
import Brands from '../Brands/Brands.jsx'
import WhyChooseUs from '../WhyChooseUs/WhyChooseUs.jsx'
import Testimonial from '../Testimonial/Testimonial.jsx'
import DownloadApp from '../DownloadApp/DownloadApp.jsx'
import Footer from '../Footer/Footer.jsx'

export default function Home() {
  return (
   <>
      <NavBar/>
      <Hero/>
      <RentalDeals/>
    
      <Steps/>
      <Brands/>
      <WhyChooseUs/>
      <Testimonial/>
      <DownloadApp/>
      <Footer/>
   </>
  )
}
