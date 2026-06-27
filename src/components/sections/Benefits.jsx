import React from 'react'
import { benefitsData } from '../../data/course'

export default function Benefits() {
  return (
    <section id="benefits" className="py-20 bg-neutral-light/30 border-y border-neutral-light/50">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-primary uppercase tracking-wider block mb-3">
            Why Choose Us
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-dark tracking-tight mb-4">
            Course Benefits designed for your growth
          </h2>
          <p className="text-neutral-medium text-base sm:text-lg">
            We focus on outcome-based training. Here is what you get when you join our Mastering Contract Drafting & Freelancing course.
          </p>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefitsData.map((benefit, index) => {
            const Icon = benefit.icon
            return (
              <div
                key={index}
                className="bg-white border border-neutral-light/50 hover:border-primary/20 p-8 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 group"
              >
                <div className="bg-primary/5 group-hover:bg-primary/10 text-primary p-4 rounded-2xl w-fit mb-6 transition-colors duration-200">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="font-extrabold text-lg text-neutral-dark mb-3">
                  {benefit.title}
                </h3>
                <p className="text-neutral-medium text-sm leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            )
          })}
        </div>

      </div>
    </section>
  )
}
