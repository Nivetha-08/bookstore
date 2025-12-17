import React from 'react'
import AboutHero from '../../components/about/AboutHero'
import AboutStore from '../../components/about/AboutStore'
import Vision from '../../components/about/Vision'
import Mission from '../../components/about/Mission'
import AboutTestimonials from '../../components/about/AboutTestimonials'
import Achievements from '../../components/about/Achievements'

const AboutPage = () => {
  return (
    <>
        <AboutHero />
        <AboutStore />
        <Vision />
        <Mission />
        <AboutTestimonials />
        <Achievements />
    </>
  )
}

export default React.memo(AboutPage)