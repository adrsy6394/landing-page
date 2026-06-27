import React from 'react'
import { Star } from 'lucide-react'
import { testimonialsData } from '../../data/course'
import student1 from '../../assets/images/student-1.webp'
import student2 from '../../assets/images/student-2.webp'
import student3 from '../../assets/images/student-3.webp'
import LazyImage from '../common/LazyImage'

const studentImages = [student1, student2, student3]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-8 max-w-7xl">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-sm font-bold text-primary uppercase tracking-wider block mb-3">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-neutral-dark tracking-tight mb-4">
            Loved by 15,000+ Learners
          </h2>
          <p className="text-neutral-medium text-base sm:text-lg">
            Hear from our alumni who transformed their legal drafting skills and launched successful legal freelancing careers.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonialsData.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white border border-neutral-light/60 p-8 rounded-2xl shadow-sm flex flex-col justify-between hover:shadow-md transition-all duration-200"
            >
              <div>
                {/* Rating stars */}
                <div className="flex gap-1 mb-6 text-orange-400">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4.5 w-4.5 fill-current" />
                  ))}
                </div>
                
                {/* Review */}
                <p className="text-neutral-medium text-sm sm:text-base leading-relaxed italic mb-8">
                  "{testimonial.review}"
                </p>
              </div>

              {/* Student info */}
              <div className="flex items-center gap-4 border-t border-neutral-light/50 pt-6">
                <LazyImage
                  src={studentImages[index]}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full border border-neutral-light"
                />
                <div>
                  <h4 className="font-bold text-neutral-dark text-sm sm:text-base">
                    {testimonial.name}
                  </h4>
                  <p className="text-xs text-neutral-medium font-semibold mt-0.5">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
