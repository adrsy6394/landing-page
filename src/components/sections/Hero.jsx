import React from 'react'
import { ArrowRight, Star, Users } from 'lucide-react'
import { motion } from 'framer-motion'
import heroImage from '../../assets/images/contract-drafting-hero.webp'
import { trackEvent } from '../../utils/analytics'

export default function Hero({ onEnrollClick }) {
  // Animation presets
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 }
    }
  }

  const imageVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  }

  return (
    <section id="home" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-gradient-to-br from-orange-50 via-white to-teal-50/30">
      {/* Background blobs for visual appeal */}
      <div className="absolute top-20 left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-10 right-[-10%] w-[50%] h-[50%] rounded-full bg-secondary/5 blur-3xl" />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10 py-12 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Hero Content */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left"
          >
            {/* Trust badge */}
            <motion.div
              variants={itemVariants}
              className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 text-primary px-4 py-1.5 rounded-full text-xs font-bold w-fit mx-auto lg:mx-0 mb-6 uppercase tracking-wider"
            >
              <Star className="h-3.5 w-3.5 fill-current" />
              Top Rated Legal Course
            </motion.div>

            <motion.h1
              variants={itemVariants}
              className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-neutral-dark leading-[1.1] mb-6"
            >
              Mastering <span className="text-primary">Contract Drafting</span> & Freelancing
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-lg md:text-xl text-neutral-medium font-medium max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              Unlock high-paying remote opportunities. Transition from theoretical legal studies to drafting professional, real-world contracts and securing international freelance clients.
            </motion.p>

            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start items-center"
            >
              <motion.a
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                href="#pricing"
                onClick={(e) => {
                  trackEvent('cta_click', { location: 'hero_primary' })
                  onEnrollClick(e)
                }}
                className="w-full sm:w-auto text-center bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-full font-bold text-base transition-all duration-200 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/35 flex items-center justify-center gap-2"
              >
                Enroll Now <ArrowRight className="h-5 w-5" />
              </motion.a>
              <motion.a
                whileHover={{ scale: 1.03, backgroundColor: 'rgba(243, 244, 246, 0.8)' }}
                whileTap={{ scale: 0.98 }}
                href="#benefits"
                onClick={() => trackEvent('cta_click', { location: 'hero_secondary' })}
                className="w-full sm:w-auto text-center border border-neutral-medium/30 hover:bg-neutral-light/50 text-neutral-dark px-8 py-4 rounded-full font-bold text-base transition-all duration-200"
              >
                View Details
              </motion.a>
            </motion.div>

            {/* Quick Metrics */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-4 pt-12 border-t border-neutral-light/60 mt-12 max-w-lg mx-auto lg:mx-0"
            >
              <div>
                <div className="text-3xl font-extrabold text-neutral-dark">15K+</div>
                <div className="text-xs text-neutral-medium font-semibold mt-1">Students Enrolled</div>
              </div>
              <div className="border-l border-neutral-light/60 pl-4">
                <div className="text-3xl font-extrabold text-neutral-dark">4.9/5</div>
                <div className="text-xs text-neutral-medium font-semibold mt-1">Average Rating</div>
              </div>
              <div className="border-l border-neutral-light/60 pl-4">
                <div className="text-3xl font-extrabold text-neutral-dark">98%</div>
                <div className="text-xs text-neutral-medium font-semibold mt-1">Success Rate</div>
              </div>
            </motion.div>

          </motion.div>

          {/* Hero Image */}
          <motion.div
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-5 relative"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl blur-2xl transform rotate-6 scale-95" />
            <div className="relative border border-white/40 bg-white/20 backdrop-blur-sm p-4 rounded-3xl shadow-2xl">
              <img
                src={heroImage}
                alt="Contract Drafting and Legal Agreements illustration"
                className="w-full h-auto rounded-2xl object-cover"
                loading="eager"
              />
            </div>
            
            {/* Small floating card - Trust element */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.8, type: 'spring' }}
              className="absolute -bottom-6 -left-6 bg-white p-4 rounded-2xl shadow-xl flex items-center gap-3 border border-neutral-light hidden sm:flex"
            >
              <div className="bg-secondary/10 p-2.5 rounded-xl text-secondary">
                <Users className="h-6 w-6" />
              </div>
              <div>
                <div className="font-bold text-neutral-dark text-sm">Join 15,000+ Students</div>
                <div className="text-xs text-neutral-medium font-medium">Learn from industry experts</div>
              </div>
            </motion.div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
