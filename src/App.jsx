import { useState } from 'react'
import Header from './components/Header'
import Marquee from './components/Marquee'
import Sidebar from './components/Sidebar'
import BannerSlider from './components/BannerSlider'
import SportsSection from './components/Sports'
import PromotionBanner from './components/PromotionBanner'
import PopularGames from './components/PopularGames'
import Footer from './components/Footer'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <>
      <Header onMenuToggle={() => setSidebarOpen((open) => !open)} />
      <Marquee />
      <Sidebar open={sidebarOpen} />
      <BannerSlider />

      {/* Page content to the right of the sidebar (full width below lg) */}
      <div className="relative left-0 ml-63 px-[5px] pb-[5px] transition-all duration-200 ease-[ease] max-lg:m-0 max-lg:p-0">
        <SportsSection />
        <PromotionBanner />
        <PopularGames />
      </div>

      <Footer />
    </>
  )
}

export default App
