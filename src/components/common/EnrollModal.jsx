import React, { useState } from 'react'
import { X, CheckCircle, AlertCircle } from 'lucide-react'
import { trackEvent } from '../../utils/analytics'

export default function EnrollModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState({ name: '', email: '', phone: '' })
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  if (!isOpen) return null

  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Clear error when typing
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const validateForm = () => {
    const newErrors = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'Full Name is required'
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!formData.email.trim()) {
      newErrors.email = 'Email address is required'
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    const phoneRegex = /^\+?[0-9]{10,14}$/
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!phoneRegex.test(formData.phone.replace(/[\s-()]/g, ''))) {
      newErrors.phone = 'Please enter a valid phone number (minimum 10 digits)'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (validateForm()) {
      trackEvent('enrollment_submit', {
        name: formData.name,
        email: formData.email,
        phone: formData.phone
      })
      setIsSubmitted(true)
    } else {
      trackEvent('enrollment_validation_failed', errors)
    }
  }

  const handleModalClose = () => {
    // Reset state on close
    setFormData({ name: '', email: '', phone: '' })
    setErrors({})
    setIsSubmitted(false)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-neutral-dark/60 backdrop-blur-sm"
        onClick={handleModalClose}
      />

      {/* Modal Box */}
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden border border-neutral-light/50 transform transition-all duration-300 scale-100 z-10">
        
        {/* Close Button */}
        <button
          onClick={handleModalClose}
          className="absolute top-4 right-4 p-2 text-neutral-medium hover:text-primary transition-colors duration-200"
          aria-label="Close modal"
        >
          <X className="h-5 w-5" />
        </button>

        {isSubmitted ? (
          // Success State
          <div className="p-8 text-center">
            <div className="bg-secondary/10 text-secondary p-4 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-10 w-10" />
            </div>
            <h3 className="text-2xl font-black text-neutral-dark mb-3">
              Application Initiated!
            </h3>
            <p className="text-neutral-medium text-sm leading-relaxed mb-6">
              Thank you for applying, <span className="font-bold text-neutral-dark">{formData.name}</span>. Adv. Sneha's admissions assistant will contact you at <span className="font-semibold">{formData.email}</span> within the next 12 hours with onboarding steps.
            </p>
            <button
              onClick={handleModalClose}
              className="bg-primary hover:bg-primary-hover text-white px-8 py-3 rounded-full font-bold text-sm transition-all duration-200 w-full"
            >
              Back to Course Details
            </button>
          </div>
        ) : (
          // Form State
          <div className="p-8">
            <h3 className="text-2xl font-black text-neutral-dark mb-2">
              Apply for Enrollment
            </h3>
            <p className="text-neutral-medium text-xs sm:text-sm mb-6 leading-relaxed">
              Fill in your details below to kickstart your contract drafting portfolio and book your onboarding call.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              {/* Name Field */}
              <div>
                <label
                  htmlFor="enroll-name"
                  className="block text-xs font-bold text-neutral-dark uppercase tracking-wider mb-2"
                >
                  Full Name
                </label>
                <input
                  id="enroll-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="e.g. Priyesh Sen"
                  className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-all duration-200 ${
                    errors.name
                      ? 'border-red-500 bg-red-50/10 focus:ring-1 focus:ring-red-500'
                      : 'border-neutral-light focus:border-primary/50 focus:ring-1 focus:ring-primary/20'
                  }`}
                />
                {errors.name && (
                  <p className="text-red-500 text-xs font-semibold mt-1.5 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" /> {errors.name}
                  </p>
                )}
              </div>

              {/* Email Field */}
              <div>
                <label
                  htmlFor="enroll-email"
                  className="block text-xs font-bold text-neutral-dark uppercase tracking-wider mb-2"
                >
                  Email Address
                </label>
                <input
                  id="enroll-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="name@example.com"
                  className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-all duration-200 ${
                    errors.email
                      ? 'border-red-500 bg-red-50/10 focus:ring-1 focus:ring-red-500'
                      : 'border-neutral-light focus:border-primary/50 focus:ring-1 focus:ring-primary/20'
                  }`}
                />
                {errors.email && (
                  <p className="text-red-500 text-xs font-semibold mt-1.5 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" /> {errors.email}
                  </p>
                )}
              </div>

              {/* Phone Field */}
              <div>
                <label
                  htmlFor="enroll-phone"
                  className="block text-xs font-bold text-neutral-dark uppercase tracking-wider mb-2"
                >
                  Phone Number
                </label>
                <input
                  id="enroll-phone"
                  type="text"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="+91 9876543210"
                  className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none transition-all duration-200 ${
                    errors.phone
                      ? 'border-red-500 bg-red-50/10 focus:ring-1 focus:ring-red-500'
                      : 'border-neutral-light focus:border-primary/50 focus:ring-1 focus:ring-primary/20'
                  }`}
                />
                {errors.phone && (
                  <p className="text-red-500 text-xs font-semibold mt-1.5 flex items-center gap-1">
                    <AlertCircle className="h-3 w-3" /> {errors.phone}
                  </p>
                )}
              </div>

              {/* Action Button */}
              <button
                type="submit"
                className="mt-2 bg-primary hover:bg-primary-hover text-white py-4 rounded-full font-bold text-sm transition-all duration-200 shadow-md shadow-primary/20 hover:shadow-lg w-full"
              >
                Submit Application
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  )
}
