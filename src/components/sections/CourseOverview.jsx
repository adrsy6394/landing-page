import React from 'react'
import { CheckCircle2 } from 'lucide-react'
import { overviewData } from '../../data/course'

export default function CourseOverview() {
  return (
    <section id="course" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Section Info */}
          <div className="lg:col-span-6">
            <span className="text-sm font-bold text-primary uppercase tracking-wider block mb-3">
              {overviewData.title}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-dark tracking-tight mb-6">
              {overviewData.subtitle}
            </h2>
            <p className="text-neutral-medium text-base sm:text-lg mb-8 leading-relaxed">
              {overviewData.description}
            </p>
            
            {/* Value items */}
            <div className="flex flex-col gap-4">
              {overviewData.points.map((point, index) => (
                <div key={index} className="flex gap-3 items-start">
                  <div className="mt-1 bg-primary/10 p-1 rounded-full text-primary">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-neutral-dark text-base">{point.title}</h4>
                    <p className="text-neutral-medium text-sm mt-0.5">{point.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Card/Graphic for visual appeal */}
          <div className="lg:col-span-6">
            <div className="relative border border-neutral-light bg-neutral-light/20 p-8 rounded-3xl overflow-hidden shadow-sm">
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-secondary/5 rounded-full blur-2xl" />
              
              <h3 className="font-black text-xl text-neutral-dark mb-6 border-b border-neutral-light pb-4">
                What makes this course different?
              </h3>
              
              <ul className="flex flex-col gap-6">
                <li className="flex gap-4">
                  <span className="text-3xl font-extrabold text-primary/30">01</span>
                  <div>
                    <h5 className="font-bold text-neutral-dark text-sm">No Pre-Recorded Boredom</h5>
                    <p className="text-xs text-neutral-medium mt-1">Live weekly interactive classes coupled with peer discussions and feedback channels.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="text-3xl font-extrabold text-primary/30">02</span>
                  <div>
                    <h5 className="font-bold text-neutral-dark text-sm">Actionable Freelancing Kit</h5>
                    <p className="text-xs text-neutral-medium mt-1">Ready-to-use proposal templates, contract templates, and client onboarding workflows.</p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="text-3xl font-extrabold text-primary/30">03</span>
                  <div>
                    <h5 className="font-bold text-neutral-dark text-sm">Lifetime Alumni Network</h5>
                    <p className="text-xs text-neutral-medium mt-1">Get ongoing job alerts, client referrals, and network with 15k+ legal professionals.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
