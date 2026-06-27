import React from 'react'
import { Award, CheckCircle2 } from 'lucide-react'
import { instructorData } from '../../data/course'
import headshotImage from '../../assets/images/instructor-headshot.webp'
import LazyImage from '../common/LazyImage'

export default function Instructor() {
  return (
    <section id="instructor" className="py-20 bg-neutral-light/20 border-y border-neutral-light/50">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-primary uppercase tracking-wider block mb-3">
            Learn from the Best
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-dark tracking-tight mb-4">
            Meet Your Lead Instructor
          </h2>
          <p className="text-neutral-medium text-base sm:text-lg">
            Our instructor combines corporate excellence with real-world mentoring to deliver actionable, career-focused guidance.
          </p>
        </div>

        {/* Profile Card */}
        <div className="bg-white border border-neutral-light/80 rounded-3xl p-8 md:p-12 shadow-sm max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Image Col */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative max-w-xs w-full">
                <div className="absolute inset-0 bg-primary/10 rounded-2xl transform rotate-3 scale-102" />
                <div className="relative bg-white p-3 rounded-2xl border border-neutral-light shadow-md">
                  <LazyImage
                    src={headshotImage}
                    alt={instructorData.name}
                    className="w-full h-auto rounded-xl"
                  />
                  <div className="absolute bottom-6 right-6 bg-secondary text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-md">
                    <Award className="h-3.5 w-3.5" /> Certified Trainer
                  </div>
                </div>
              </div>
            </div>

            {/* Info Col */}
            <div className="lg:col-span-7">
              <h3 className="text-2xl font-black text-neutral-dark mb-1">
                {instructorData.name}
              </h3>
              <p className="text-primary font-bold text-sm mb-6">
                {instructorData.role}
              </p>
              
              <p className="text-neutral-medium text-base leading-relaxed mb-8">
                {instructorData.bio}
              </p>

              {/* Achievements */}
              <div className="mb-8">
                <h4 className="font-extrabold text-neutral-dark text-sm mb-4 uppercase tracking-wider">
                  Key Accomplishments
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {instructorData.achievements.map((ach, idx) => (
                    <li key={idx} className="flex gap-2 items-start text-sm text-neutral-medium font-medium">
                      <CheckCircle2 className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                      <span>{ach}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Quick Metrics */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-neutral-light">
                {instructorData.metrics.map((metric, idx) => (
                  <div key={idx} className="text-center lg:text-left">
                    <div className="text-2xl sm:text-3xl font-black text-neutral-dark">{metric.value}</div>
                    <div className="text-xs text-neutral-medium font-semibold mt-1">{metric.label}</div>
                  </div>
                ))}
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  )
}
