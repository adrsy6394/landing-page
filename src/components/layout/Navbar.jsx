import React, { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import { trackEvent } from '../../utils/analytics'

const navigationItems = [
  { name: 'Home', href: '#home' },
  { name: 'Course', href: '#course' },
  { name: 'Benefits', href: '#benefits' },
  { name: 'Outcomes', href: '#outcomes' },
  { name: 'Instructor', href: '#instructor' },
  { name: 'Testimonials', href: '#testimonials' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'FAQ', href: '#faq' },
]

export default function Navbar({ onEnrollClick }) {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  const activeId = useScrollSpy(
    navigationItems.map(item => item.href)
  )

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-md border-b border-neutral-light/50 py-3 shadow-sm'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-2">
            <span className="text-2xl font-extrabold tracking-tight text-neutral-dark">
              Law<span className="text-primary">ctopus</span>
            </span>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {navigationItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`text-sm font-semibold transition-colors duration-200 ${
                    activeId === item.href.slice(1)
                      ? 'text-primary'
                      : 'text-neutral-medium hover:text-primary'
                  }`}
                >
                  {item.name}
                </a>
              ))}
            </div>
            <a
              href="#pricing"
              onClick={(e) => {
                trackEvent('cta_click', { location: 'navbar_desktop' })
                onEnrollClick(e)
              }}
              className="bg-primary hover:bg-primary-hover text-white px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-200 shadow-md shadow-primary/20 hover:shadow-lg hover:shadow-primary/30"
            >
              Enroll Now
            </a>
          </div>

          {/* Mobile menu toggle */}
          <div className="lg:hidden flex items-center gap-4">
            <a
              href="#pricing"
              onClick={(e) => {
                trackEvent('cta_click', { location: 'navbar_mobile' })
                onEnrollClick(e)
              }}
              className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-full font-bold text-xs transition-all duration-200 shadow-md shadow-primary/20"
            >
              Enroll Now
            </a>
             <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-neutral-dark hover:text-primary transition-colors duration-200"
              aria-label="Toggle menu"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <div
        id="mobile-menu"
        aria-hidden={!isOpen}
        className={`lg:hidden fixed inset-x-0 top-[60px] bg-white border-b border-neutral-light shadow-xl transition-all duration-300 ease-in-out ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="px-6 py-6 flex flex-col gap-4">
          {navigationItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={`text-base font-semibold transition-colors duration-200 py-2 border-b border-neutral-light/50 ${
                activeId === item.href.slice(1)
                  ? 'text-primary'
                  : 'text-neutral-dark hover:text-primary'
              }`}
            >
              {item.name}
            </a>
          ))}
        </div>
      </div>
    </nav>
  )
}
