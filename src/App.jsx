import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Phone, Calendar, MapPin, Menu, X, ChevronRight, Star, Heart, Activity, Facebook, Instagram, Linkedin, Shield, Sun, Moon } from 'lucide-react'
import Lenis from '@studio-freight/lenis'
import Hero from './components/Hero/Hero'
import Awareness from './components/Awareness/Awareness'
import Booking from './components/Booking/Booking'
import Reviews from './components/Reviews/Reviews'
import Location from './components/Location/Location'
import './App.css'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [isDarkMode, setIsDarkMode] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark'
    }
    return false
  })

  // Theme persistence
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.setAttribute('data-theme', 'dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.removeAttribute('data-theme')
      localStorage.setItem('theme', 'light')
    }
  }, [isDarkMode])

  useEffect(() => {
    const lenis = new Lenis()

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    // Scroll Spy Logic
    const sections = ['home', 'services', 'booking', 'reviews', 'location']
    
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 100 // Offset for navbar

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)

    return () => {
      lenis.destroy()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  const navLinks = [
    { name: 'Health', href: '#services', id: 'services' },
    { name: 'Booking', href: '#booking', id: 'booking' },
    { name: 'Reviews', href: '#reviews', id: 'reviews' },
    { name: 'Clinic', href: '#location', id: 'location' },
  ]

  return (
    <div className="app-wrapper">
      {/* Navigation */}
      <nav className="navbar glass">
        <div className="container nav-content">
          <div className="logo-group">
            <div className="logo-icon-wrapper">
              <Shield className="logo-shield" size={32} />
              <Activity className="logo-activity" size={16} />
            </div>
            <a href="#home" onClick={() => setActiveSection('home')} className="logo-text">Carewell <span className="text-gradient">Dental</span></a>
          </div>
          
          <div className="nav-links desktop-only">
            {navLinks.map((link) => (
              <a 
                key={link.id} 
                href={link.href}
                className={activeSection === link.id ? 'active' : ''}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="nav-actions">
            <a href="#booking" className="cta-button desktop-only">
              Book Appointment <Calendar size={18} />
            </a>

            <button 
              className="theme-toggle" 
              onClick={() => setIsDarkMode(!isDarkMode)}
              aria-label={isDarkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
          </div>

          <button className="menu-toggle mobile-only" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`mobile-menu ${isMenuOpen ? 'open' : ''}`}>
          <div className="mobile-menu-links">
            {navLinks.map((link) => (
              <a 
                key={link.id} 
                href={link.href}
                className={activeSection === link.id ? 'active' : ''}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
          </div>
          <a href="#booking" className="cta-button mobile-cta" onClick={() => setIsMenuOpen(false)}>
            Book Appointment <Calendar size={18} />
          </a>
        </div>
      </nav>

      <main>
        <Hero />
        <Awareness />
        <Booking />
        <Reviews />
        <Location />
      </main>

      <footer className="footer section">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="logo-group">
                <div className="logo-icon-wrapper">
                  <Shield className="logo-shield" size={32} />
                  <Activity className="logo-activity" size={16} />
                </div>
                <span className="logo-text">Carewell <span className="text-gradient">Dental</span></span>
              </div>
              <p>Precision dentistry with a human heart. Serving the Dania community with pride.</p>
            </div>
            <div className="footer-links">
              <h4>Quick Links</h4>
              <a href="#services">Awareness</a>
              <a href="#booking">Booking</a>
              <a href="#reviews">Reviews</a>
              <a href="#location">Location</a>
            </div>
            <div className="footer-social">
              <h4>Follow Us</h4>
              <div className="social-icons">
                <a href="#" aria-label="Facebook"><Facebook size={20} /></a>
                <a href="#" aria-label="Instagram"><Instagram size={20} /></a>
                <a href="#" aria-label="LinkedIn"><Linkedin size={20} /></a>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 Carewell Dental Clinic. All rights reserved.</p>
            <p>Designed with <span className="text-gradient">Prismatic Healthcare</span></p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
