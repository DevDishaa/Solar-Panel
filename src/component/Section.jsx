import React from 'react'
import WhyChooseCambridgeSolar from './WhyChooseCambridgeSolar'
import EvChargerSection from './EvChargerSection'
import LogoCarousel from './LogoCarousel'

const Section = () => {

  return (
    <section className='bg-red-500'style={{background:"url('https://cambridge-solar.co.uk/wp-content/uploads/2025/03/why-choose-background-scaled.webp')",objectFit:'cover'}}>
        <WhyChooseCambridgeSolar/>
        <EvChargerSection/>
        <LogoCarousel/>

       
    </section>
  )
}

export default Section