import React, { useState } from 'react'
import { ChevronDown, HelpCircle } from 'lucide-react'
import { faqData } from '../../data/course'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)

  const toggleFAQ = (index) => {
    if (openIndex === index) {
      setOpenIndex(null)
    } else {
      setOpenIndex(index)
    }
  }

  return (
    <section id="faq" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-primary uppercase tracking-wider block mb-3">
            Questions?
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-dark tracking-tight mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-neutral-medium text-base sm:text-lg">
            Got queries about the course layout, certificates, or freelancing module? We have answers.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="flex flex-col gap-4">
          {faqData.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={index}
                className={`border rounded-2xl transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'border-primary/20 bg-orange-50/5 shadow-sm'
                    : 'border-neutral-light/60 hover:border-neutral-light bg-white'
                }`}
              >
                {/* Header/Question click area */}
                <button
                  onClick={() => toggleFAQ(index)}
                  className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="flex gap-4 items-center pr-4">
                    <HelpCircle className={`h-5 w-5 flex-shrink-0 ${isOpen ? 'text-primary' : 'text-neutral-medium/60'}`} />
                    <span className="font-bold text-neutral-dark text-base sm:text-lg">
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-5 w-5 text-neutral-medium/60 transition-transform duration-200 flex-shrink-0 ${
                      isOpen ? 'transform rotate-180 text-primary' : ''
                    }`}
                  />
                </button>

                {/* Animated/Expanding Content panel */}
                <div
                  className={`transition-all duration-200 ease-in-out ${
                    isOpen ? 'max-h-[300px] border-t border-neutral-light/40' : 'max-h-0 pointer-events-none'
                  }`}
                >
                  <div className="p-6 text-neutral-medium text-sm sm:text-base leading-relaxed bg-white/50">
                    {faq.answer}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
