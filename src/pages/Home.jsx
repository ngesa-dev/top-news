import React from 'react'
import SEO from '../components/SEO'
import HeroSection from '../components/HeroSection'
import StatsSection from '../components/StatsSection'

const Home = () => {
  return (
    <main className="p-6 bg-blueish-bg">
      <SEO 
        title="Home | Pro YouTuber Website Template"
        description="Affordable websites for YouTubers to grow, sell merch, and build authority."
      />
     <HeroSection/>
     <StatsSection/>
    </main>
  )
}

export default Home