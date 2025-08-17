import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Construction, Phone, Mail } from 'lucide-react'

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-white shadow-lg backdrop-blur-md' 
            : 'bg-transparent'
        }`}
      >
        <div className="container-max">
          <div className="flex items-center justify-between h-20 px-4 sm:px-6 lg:px-8">
            {/* Logo */}
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="flex items-center space-x-3"
            >
              <div className={`p-2 rounded-lg transition-colors duration-300 ${
                isScrolled ? 'bg-primary-600' : 'bg-white/10 backdrop-blur-sm'
              }`}>
                <Construction 
                  className={`w-8 h-8 transition-colors duration-300 ${
                    isScrolled ? 'text-white' : 'text-white'
                  }`} 
                />
              </div>
              <div className="flex flex-col">
                <span className={`text-xl font-bold transition-colors duration-300 ${
                  isScrolled ? 'text-secondary-900' : 'text-white'
                }`}>
                  Rodovias
                </span>
                <span className={`text-sm font-semibold transition-colors duration-300 ${
                  isScrolled ? 'text-primary-600' : 'text-accent-orange'
                }`}>
                  BRASIL
                </span>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              {[
                { name: 'Início', id: 'hero' },
                { name: 'Sobre', id: 'about' },
                { name: 'Serviços', id: 'services' },
                { name: 'Contato', id: 'contact' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`font-medium transition-all duration-300 hover:scale-105 ${
                    isScrolled 
                      ? 'text-secondary-700 hover:text-primary-600' 
                      : 'text-white hover:text-accent-orange'
                  }`}
                >
                  {item.name}
                </button>
              ))}
            </nav>

            {/* Contact Info & CTA */}
            <div className="hidden lg:flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Phone className={`w-4 h-4 ${isScrolled ? 'text-primary-600' : 'text-white'}`} />
                <span className={`text-sm font-medium ${isScrolled ? 'text-secondary-700' : 'text-white'}`}>
                  (11) 9999-9999
                </span>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => scrollToSection('contact')}
                className="btn-primary"
              >
                Orçamento
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                isScrolled ? 'text-secondary-900' : 'text-white'
              }`}
            >
              <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                <span className={`block h-0.5 w-6 transition-all ${
                  isMobileMenuOpen ? 'rotate-45 translate-y-1.5' : ''
                } ${isScrolled ? 'bg-secondary-900' : 'bg-white'}`} />
                <span className={`block h-0.5 w-6 transition-all ${
                  isMobileMenuOpen ? 'opacity-0' : ''
                } ${isScrolled ? 'bg-secondary-900' : 'bg-white'}`} />
                <span className={`block h-0.5 w-6 transition-all ${
                  isMobileMenuOpen ? '-rotate-45 -translate-y-1.5' : ''
                } ${isScrolled ? 'bg-secondary-900' : 'bg-white'}`} />
              </div>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ 
            opacity: isMobileMenuOpen ? 1 : 0, 
            height: isMobileMenuOpen ? 'auto' : 0 
          }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-white shadow-lg overflow-hidden"
        >
          <div className="px-4 py-6 space-y-4">
            {[
              { name: 'Início', id: 'hero' },
              { name: 'Sobre', id: 'about' },
              { name: 'Serviços', id: 'services' },
              { name: 'Contato', id: 'contact' }
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left py-2 text-secondary-700 hover:text-primary-600 font-medium transition-colors"
              >
                {item.name}
              </button>
            ))}
            <div className="pt-4 border-t border-gray-200">
              <div className="flex items-center space-x-2 mb-3">
                <Phone className="w-4 h-4 text-primary-600" />
                <span className="text-sm text-secondary-700">(11) 9999-9999</span>
              </div>
              <button
                onClick={() => scrollToSection('contact')}
                className="btn-primary w-full"
              >
                Solicitar Orçamento
              </button>
            </div>
          </div>
        </motion.div>
      </motion.header>
    </>
  )
}