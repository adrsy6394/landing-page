import React from 'react'
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-neutral-dark text-gray-300 border-t border-neutral-light/10 pt-16 pb-12 relative z-10">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        
        {/* Footer Top */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 mb-12">
          
          {/* Logo & About */}
          <div className="lg:col-span-4">
            <a href="#home" className="flex items-center gap-2 mb-6">
              <span className="text-2xl font-extrabold tracking-tight text-white">
                Law<span className="text-primary">ctopus</span>
              </span>
            </a>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Lawctopus is India's leading legal education portal. We provide high-quality courses, job opportunities, and training programs designed to help law students and legal professionals thrive.
            </p>
            
            {/* Social Links */}
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-primary/20 hover:text-white transition-colors duration-200">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-primary/20 hover:text-white transition-colors duration-200">
                <Twitter className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-primary/20 hover:text-white transition-colors duration-200">
                <Linkedin className="h-4 w-4" />
              </a>
              <a href="#" className="p-2 rounded-full bg-white/5 hover:bg-primary/20 hover:text-white transition-colors duration-200">
                <Instagram className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 lg:col-start-6">
            <h4 className="font-extrabold text-white text-sm uppercase tracking-wider mb-6">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3 text-sm">
              <li>
                <a href="#home" className="hover:text-primary transition-colors duration-200">Home</a>
              </li>
              <li>
                <a href="#course" className="hover:text-primary transition-colors duration-200">Course Overview</a>
              </li>
              <li>
                <a href="#benefits" className="hover:text-primary transition-colors duration-200">Benefits</a>
              </li>
              <li>
                <a href="#outcomes" className="hover:text-primary transition-colors duration-200">Outcomes</a>
              </li>
              <li>
                <a href="#instructor" className="hover:text-primary transition-colors duration-200">Instructor</a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-primary transition-colors duration-200">Testimonials</a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-primary transition-colors duration-200">Pricing</a>
              </li>
              <li>
                <a href="#faq" className="hover:text-primary transition-colors duration-200">FAQs</a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h4 className="font-extrabold text-white text-sm uppercase tracking-wider mb-6">
              Contact Us
            </h4>
            <ul className="flex flex-col gap-4 text-sm text-gray-400">
              <li className="flex gap-3 items-start">
                <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                <a href="mailto:courses@lawctopus.com" className="hover:text-primary transition-colors duration-200">
                  courses@lawctopus.com
                </a>
              </li>
              <li className="flex gap-3 items-start">
                <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                <a href="tel:+919876543210" className="hover:text-primary transition-colors duration-200">
                  +91 98765 43210
                </a>
              </li>
              <li className="flex gap-3 items-start">
                <MapPin className="h-5 w-5 text-primary flex-shrink-0" />
                <span>
                  12, Level 4, Lawctopus Towers, Sector 62, Noida, UP, India
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="border-t border-neutral-light/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500 font-medium">
          <p>© {new Date().getFullYear()} Lawctopus. All rights reserved.</p>
          
          <div className="flex gap-6">
            <a href="#" className="hover:text-primary transition-colors duration-200">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors duration-200">Terms & Conditions</a>
            <a href="#" className="hover:text-primary transition-colors duration-200">Refund Policy</a>
          </div>
        </div>

      </div>
    </footer>
  )
}
