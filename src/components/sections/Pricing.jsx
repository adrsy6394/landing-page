import React from 'react'
import { Check, ShieldCheck } from 'lucide-react'
import { pricingData } from '../../data/course'
import { trackEvent } from '../../utils/analytics'

export default function Pricing({ onEnrollClick }) {
  return (
    <section id="pricing" className="py-20 bg-neutral-light/20 border-y border-neutral-light/50 relative overflow-hidden">
      {/* Decorative gradient sphere */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="container mx-auto px-4 md:px-8 max-w-7xl relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-primary uppercase tracking-wider block mb-3">
            Investment
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-dark tracking-tight mb-4">
            Affordable Pricing for Serious Learners
          </h2>
          <p className="text-neutral-medium text-base sm:text-lg">
            Invest in your future. Acquire contract drafting skills that will pay for themselves with your very first freelance client.
          </p>
        </div>

        {/* Pricing Card Wrapper */}
        <div className="max-w-xl mx-auto bg-white border border-neutral-light rounded-3xl shadow-xl overflow-hidden">
          
          {/* Card Header / Discount Info */}
          <div className="bg-neutral-dark text-white p-8 text-center relative">
            <div className="absolute top-4 right-4 bg-primary text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full shadow-sm">
              {pricingData.badge}
            </div>
            
            <h3 className="font-extrabold text-xl mb-2 text-gray-200">
              Complete Course & Toolkit
            </h3>
            
            {/* Price display */}
            <div className="flex items-center justify-center gap-3 mt-4">
              <span className="text-neutral-medium text-lg line-through text-gray-400">
                {pricingData.originalPrice}
              </span>
              <span className="text-4xl sm:text-5xl font-black text-white">
                {pricingData.currentPrice}
              </span>
              <span className="bg-primary/20 text-primary border border-primary/30 text-xs font-bold px-2.5 py-1 rounded-md">
                {pricingData.discount}
              </span>
            </div>
            <p className="text-xs text-gray-400 mt-3">All taxes and materials included • One-time payment</p>
          </div>

          {/* Features List */}
          <div className="p-8 sm:p-10">
            <h4 className="font-extrabold text-neutral-dark text-sm uppercase tracking-wider mb-6">
              What's Included:
            </h4>
            
            <ul className="flex flex-col gap-4 mb-8">
              {pricingData.features.map((feat, idx) => (
                <li key={idx} className="flex gap-3 items-start text-sm text-neutral-medium font-semibold">
                  <div className="mt-0.5 bg-secondary/15 text-secondary p-0.5 rounded-full flex-shrink-0">
                    <Check className="h-4 w-4 stroke-[3]" />
                  </div>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <button
              onClick={(e) => {
                trackEvent('cta_click', { location: 'pricing_checkout' })
                onEnrollClick(e)
              }}
              className="w-full bg-primary hover:bg-primary-hover text-white py-4 rounded-full font-bold text-base transition-all duration-200 shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/35 flex items-center justify-center gap-2 mb-6"
            >
              Enroll in the Course Now
            </button>

            {/* Moneyback guarantee / Trust */}
            <div className="flex items-center justify-center gap-2.5 text-xs text-neutral-medium font-medium border-t border-neutral-light pt-6">
              <ShieldCheck className="h-5 w-5 text-secondary flex-shrink-0" />
              <span>Secure Payment • Instant Access • 100% Satisfaction Guarantee</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
