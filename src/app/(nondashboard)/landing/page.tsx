import React from 'react'
import Herosection from './Herosection'
import FeaturesSection from './FeaturesSection'
import DiscoverSection from './DiscoverSection'
import CallToActionSection from './CallToActionSection'
import FooterSection from './FooterSection'

const Landing = () => {
  return (
    <div>
      <Herosection></Herosection>
    <FeaturesSection></FeaturesSection>
    <DiscoverSection></DiscoverSection>
    <CallToActionSection></CallToActionSection>
    <FooterSection></FooterSection>
    </div>
  )
}

export default Landing