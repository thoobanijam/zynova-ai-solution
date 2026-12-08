import React from 'react'
import Hero from './Component/Hero';
import Achievements from './Component/Achievements';
import Technologies from './Component/Technologies';
import Testimonials from './Component/Testimonials';
import ImageNav from './Component/ImageNav';
import SlidingImage from './Component/SlidingImage';
const page = () => {
  return (
    <div>
     <Hero/>
     <Achievements/>
     <ImageNav/>
     <Technologies/>
     <Testimonials/>
     <SlidingImage/>
    </div>
  )
}

export default page