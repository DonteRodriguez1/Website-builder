'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow'
import { AnimateIn } from '@/components/ui/AnimateIn'

const schema = z.object({
  firstName: z.string().min(2, 'Required'),
  lastName: z.string().min(2, 'Required'),
  email: z.string().email('Invalid email'),
  phone: z.string().min(10, 'Enter a valid phone number'),
  address: z.string().min(5, 'Required'),
  workType: z.string().min(1, 'Please select a service'),
  description: z.string().min(10, 'Please describe your project'),
  contactTime: z.string().min(1, 'Please select a time'),
})

type FormData = z.infer<typeof schema>

const timeSlots = [
  'Monday Morning (8am–12pm)',
  'Monday Afternoon (12pm–5pm)',
  'Tuesday Morning (8am–12pm)',
  'Tuesday Afternoon (12pm–5pm)',
  'Wednesday Morning (8am–12pm)',
  'Wednesday Afternoon (12pm–5pm)',
  'Thursday Morning (8am–12pm)',
  'Thursday Afternoon (12pm–5pm)',
  'Friday Morning (8am–12pm)',
  'Friday Afternoon (12pm–5pm)',
]

const workTypes = {
  Residential: [
    'Renovation & Remodeling',
    'Roofing & Exterior',
    'Design & Planning',
  ],
  'Specialty Trades': ['Electrical Services', 'Plumbing', 'HVAC'],
  Commercial: ['Commercial Construction'],
}

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  const onSubmit = async (data: FormData) => {
    // Simulate submission
    await new Promise((r) => setTimeout(r, 1000))
    console.log('Form data:', data)
    setSubmitted(true)
  }

  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]" id="contact">
      {/* Left — contact info */}
      <div className="bg-green px-8 md:px-14 py-16 md:py-24 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full border border-white/5 pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-48 h-48 rounded-full border border-white/5 pointer-events-none" />

        <div className="relative z-10">
          <AnimateIn direction="left">
            <SectionEyebrow text="Get In Touch" light />
          </AnimateIn>
          <AnimateIn direction="up" delay={150}>
            <h2 className="font-heading font-extrabold text-3xl md:text-4xl uppercase leading-[0.95] text-white mb-6">
              LET&apos;S TALK YOUR PROJECT.
            </h2>
          </AnimateIn>
          <AnimateIn direction="up" delay={250}>
            <p className="font-body font-medium text-base text-white/70 leading-relaxed mb-10">
              Ready to get started? Fill out the form and our team will reach out within one business day with your free estimate.
            </p>
          </AnimateIn>

          <AnimateIn direction="up" delay={350}>
            <div className="flex flex-col gap-6">
              {[
                {
                  icon: (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                    </svg>
                  ),
                  label: 'Phone',
                  value: '(610) 905-3979',
                  href: 'tel:6109053979',
                },
                {
                  icon: (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                    </svg>
                  ),
                  label: 'Email',
                  value: 'info@mitribrothers.com',
                  href: 'mailto:info@mitribrothers.com',
                },
                {
                  icon: (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd"/>
                    </svg>
                  ),
                  label: 'Address',
                  value: 'Allentown, PA · Serving Greater Lehigh Valley',
                  href: null,
                },
                {
                  icon: (
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd"/>
                    </svg>
                  ),
                  label: 'Hours',
                  value: 'Mon–Fri 7am–6pm · 24/7 Emergency',
                  href: null,
                },
              ].map(({ icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-white flex-shrink-0">
                    {icon}
                  </div>
                  <div>
                    <div className="font-heading font-extrabold text-xs uppercase tracking-widest text-white/50 mb-0.5">
                      {label}
                    </div>
                    {href ? (
                      <a href={href} className="font-body font-medium text-white hover:text-white/80 transition-colors duration-200">
                        {value}
                      </a>
                    ) : (
                      <p className="font-body font-medium text-white">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </AnimateIn>
        </div>
      </div>

      {/* Right — form */}
      <div className="bg-off px-8 md:px-14 py-16 md:py-24">
        {submitted ? (
          <AnimateIn direction="scale" className="h-full flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full bg-green/10 border-2 border-green flex items-center justify-center mb-6">
              <svg className="w-8 h-8 text-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/>
              </svg>
            </div>
            <h3 className="font-heading font-extrabold text-2xl uppercase text-dark mb-3">
              Request Received!
            </h3>
            <p className="font-body font-medium text-gray max-w-sm">
              Thank you! Our team will review your project and reach out within one business day.
            </p>
          </AnimateIn>
        ) : (
          <>
            <AnimateIn direction="right" delay={100}>
              <SectionEyebrow text="Free Estimate" />
              <h2 className="font-heading font-extrabold text-2xl md:text-3xl uppercase leading-tight text-dark mb-8">
                SUBMIT ESTIMATE REQUEST
              </h2>
            </AnimateIn>

            <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
              {/* Name row */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-heading font-extrabold text-xs uppercase tracking-widest text-dark/60 mb-1.5">
                    First Name
                  </label>
                  <input
                    {...register('firstName')}
                    className={`w-full bg-white border ${errors.firstName ? 'border-red-400' : 'border-green/15'} rounded-md px-4 py-3 font-body text-sm text-dark focus:outline-none focus:ring-2 focus:ring-green/30 transition-all duration-200`}
                    placeholder="John"
                  />
                  {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName.message}</p>}
                </div>
                <div>
                  <label className="block font-heading font-extrabold text-xs uppercase tracking-widest text-dark/60 mb-1.5">
                    Last Name
                  </label>
                  <input
                    {...register('lastName')}
                    className={`w-full bg-white border ${errors.lastName ? 'border-red-400' : 'border-green/15'} rounded-md px-4 py-3 font-body text-sm text-dark focus:outline-none focus:ring-2 focus:ring-green/30 transition-all duration-200`}
                    placeholder="Smith"
                  />
                  {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName.message}</p>}
                </div>
              </div>

              {/* Contact row */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block font-heading font-extrabold text-xs uppercase tracking-widest text-dark/60 mb-1.5">
                    Email
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    className={`w-full bg-white border ${errors.email ? 'border-red-400' : 'border-green/15'} rounded-md px-4 py-3 font-body text-sm text-dark focus:outline-none focus:ring-2 focus:ring-green/30 transition-all duration-200`}
                    placeholder="john@email.com"
                  />
                  {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email.message}</p>}
                </div>
                <div>
                  <label className="block font-heading font-extrabold text-xs uppercase tracking-widest text-dark/60 mb-1.5">
                    Phone
                  </label>
                  <input
                    {...register('phone')}
                    type="tel"
                    className={`w-full bg-white border ${errors.phone ? 'border-red-400' : 'border-green/15'} rounded-md px-4 py-3 font-body text-sm text-dark focus:outline-none focus:ring-2 focus:ring-green/30 transition-all duration-200`}
                    placeholder="(610) 555-0100"
                  />
                  {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone.message}</p>}
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="block font-heading font-extrabold text-xs uppercase tracking-widest text-dark/60 mb-1.5">
                  Project Address
                </label>
                <input
                  {...register('address')}
                  className={`w-full bg-white border ${errors.address ? 'border-red-400' : 'border-green/15'} rounded-md px-4 py-3 font-body text-sm text-dark focus:outline-none focus:ring-2 focus:ring-green/30 transition-all duration-200`}
                  placeholder="123 Main St, Allentown, PA"
                />
                {errors.address && <p className="text-red-500 text-xs mt-1">{errors.address.message}</p>}
              </div>

              {/* Work type */}
              <div>
                <label className="block font-heading font-extrabold text-xs uppercase tracking-widest text-dark/60 mb-1.5">
                  Type of Work
                </label>
                <select
                  {...register('workType')}
                  className={`w-full bg-white border ${errors.workType ? 'border-red-400' : 'border-green/15'} rounded-md px-4 py-3 font-body text-sm text-dark focus:outline-none focus:ring-2 focus:ring-green/30 transition-all duration-200`}
                >
                  <option value="">Select a service...</option>
                  {Object.entries(workTypes).map(([group, items]) => (
                    <optgroup key={group} label={group}>
                      {items.map((item) => (
                        <option key={item} value={item}>{item}</option>
                      ))}
                    </optgroup>
                  ))}
                </select>
                {errors.workType && <p className="text-red-500 text-xs mt-1">{errors.workType.message}</p>}
              </div>

              {/* Description */}
              <div>
                <label className="block font-heading font-extrabold text-xs uppercase tracking-widest text-dark/60 mb-1.5">
                  Project Description
                </label>
                <textarea
                  {...register('description')}
                  rows={4}
                  className={`w-full bg-white border ${errors.description ? 'border-red-400' : 'border-green/15'} rounded-md px-4 py-3 font-body text-sm text-dark focus:outline-none focus:ring-2 focus:ring-green/30 transition-all duration-200 resize-none`}
                  placeholder="Tell us about your project..."
                />
                {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message}</p>}
              </div>

              {/* Contact time */}
              <div>
                <label className="block font-heading font-extrabold text-xs uppercase tracking-widest text-dark/60 mb-1.5">
                  Best Time to Reach You
                </label>
                <select
                  {...register('contactTime')}
                  className={`w-full bg-white border ${errors.contactTime ? 'border-red-400' : 'border-green/15'} rounded-md px-4 py-3 font-body text-sm text-dark focus:outline-none focus:ring-2 focus:ring-green/30 transition-all duration-200`}
                >
                  <option value="">Select a time slot...</option>
                  {timeSlots.map((slot) => (
                    <option key={slot} value={slot}>{slot}</option>
                  ))}
                </select>
                {errors.contactTime && <p className="text-red-500 text-xs mt-1">{errors.contactTime.message}</p>}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-dark hover:bg-green text-white font-heading font-extrabold uppercase tracking-widest text-sm py-4 rounded-md transition-all duration-300 flex items-center justify-center gap-3 group disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                    </svg>
                    Submitting...
                  </>
                ) : (
                  <>
                    Submit Estimate Request
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7"/>
                    </svg>
                  </>
                )}
              </button>
            </form>
          </>
        )}
      </div>
    </section>
  )
}
