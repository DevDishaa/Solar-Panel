import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Navbar from './component/Navbar'
import HeroSection from './component/HeroSection'
import StatsSection from './component/StatsSection'
import AboutSection from './component/AboutSection'
import SolarPVEnquiries from './component/SolarPVEnquiries'
import LocalSolarInstallers from './component/LocalSolarInstallers'
import TechnicalSupport from './component/TechnicalSupport'
import SolarBatteryStorage from './component/SolarBatteryStorage'
import Section from './component/Section'
import ReviewsCarousel from './component/ReviewsCarousel'
import ContactSection from './component/ContactSection'
import Footer from './component/Footer'

function App() {
  
  return (
 <>
 
 <Navbar/>
 <HeroSection/>
<StatsSection/>
<AboutSection/>
<SolarPVEnquiries/>
<LocalSolarInstallers/>
<TechnicalSupport/>
<SolarBatteryStorage/>
<Section/>
<ReviewsCarousel/>
<Footer/>

 </>
  )
}

export default App
