import { } from 'react'
import './App.css'

import Banner from './components/Banner'
import PromoSection from './components/PromoSection'
import PopularGames from './components/PopularGames'
import NeonInfoSection from './components/NeonInfoSection'
import SocialMediaSection from './components/SocialMediaSection'
import Footer from './components/Footer'
import BackgroundFixed from './components/Background-fixed'
import AccountPage from './components/AccountPage'


import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <Router>
      <Routes>
       
        <Route
          path="/"
          element={
            <>
              <Banner />
              <BackgroundFixed>
                <PromoSection />
                <PopularGames />
                <NeonInfoSection />
                <SocialMediaSection />
                <Footer />
              </BackgroundFixed>
            </>
          }
        />

        <Route path="/account/*" element={<AccountPage />} />
      </Routes>
    </Router>
  )
}

export default App