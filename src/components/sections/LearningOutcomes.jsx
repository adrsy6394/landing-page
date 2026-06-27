import React from 'react'
import { Check } from 'lucide-react'
import { outcomesData } from '../../data/course'

export default function LearningOutcomes() {
  return (
    <section id="outcomes" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-primary uppercase tracking-wider block mb-3">
            What You Will Achieve
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-dark tracking-tight mb-4">
            Learning Outcomes
          </h2>
          <p className="text-neutral-medium text-base sm:text-lg">
            By the end of this course, you will possess highly marketable practical legal skills that you can sell immediately to clients worldwide.
          </p>
        </div>

        {/* Outcomes Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {outcomesData.map((outcome, index) => (
            <div
              key={index}
              className="flex gap-4 p-6 rounded-2xl border border-neutral-light/50 bg-white hover:bg-orange-50/10 hover:border-primary/20 transition-all duration-200"
            >
              <div className="flex-shrink-0 bg-primary/10 text-primary p-1.5 rounded-full h-fit mt-1">
                <Check className="h-4 w-4 stroke-[3]" />
              </div>
              <div>
                <h3 className="font-extrabold text-base text-neutral-dark mb-2">
                  {outcome.title}
                </h3>
                <p className="text-neutral-medium text-sm leading-relaxed">
                  {outcome.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
