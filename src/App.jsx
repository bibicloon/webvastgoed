import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './styles/subpages.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';
import SmoothScrollProvider from './components/SmoothScrollProvider';
import PageTransition from './components/PageTransition';
import NextPageBridge from './components/NextPageBridge';
import Home from './pages/Home';
import Investeringsplannen from './pages/Investeringsplannen';
import DigitaleGroei from './pages/DigitaleGroei';
import Portfolio from './pages/Portfolio';
import OverOns from './pages/OverOns';
import FAQPage from './pages/FAQPage';
import Kennisbank from './pages/Kennisbank';
import RegioPage from './pages/RegioPage';
import Contact from './pages/Contact';
import Privacybeleid from './pages/Privacybeleid';
import AlgemeneVoorwaarden from './pages/AlgemeneVoorwaarden';

export default function App() {
  return (
    <Router>
      <SmoothScrollProvider>
        <div style={{ backgroundColor: '#090E17', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          {/* Sticky Luxury Header */}
          <Navbar />

          {/* Multi-Page Route Content with Crisp Masked Entrance */}
          <main style={{ flex: 1 }}>
            <PageTransition>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/investeringsplannen" element={<Investeringsplannen />} />
                <Route path="/digitale-groei" element={<DigitaleGroei />} />
                <Route path="/portfolio" element={<Portfolio />} />
                <Route path="/over-ons" element={<OverOns />} />
                <Route path="/faq" element={<FAQPage />} />
                <Route path="/kennisbank" element={<Kennisbank />} />
                <Route path="/kennisbank/:slug" element={<Kennisbank />} />
                <Route path="/regio/:slug" element={<RegioPage />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/privacybeleid" element={<Privacybeleid />} />
                <Route path="/algemene-voorwaarden" element={<AlgemeneVoorwaarden />} />
              </Routes>
            </PageTransition>
          </main>

          {/* Architectural Next-Page Progression Bridge */}
          <NextPageBridge />

          {/* Footer Framing */}
          <Footer />

          {/* Direct WhatsApp Floating Button */}
          <WhatsAppButton />
        </div>
      </SmoothScrollProvider>
    </Router>
  );
}
