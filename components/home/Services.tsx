'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { services } from '@/lib/services'
import { SectionEyebrow } from '@/components/ui/SectionEyebrow'
import { AnimateIn } from '@/components/ui/AnimateIn'

type Tab = 'residential' | 'commercial' | 'specialty'

const tabs: { id: Tab; label: string }[] = [
  { id: 'residential', label: 'Residential' },
  { id: 'commercial', label: 'Commercial' },
  { id: 'specialty', label: 'Specialty Trades' },
]

function ServiceCard({ service, index }: { service: typeof services[number]; index: number }) {
  return (
    <AnimateIn direction="up" delay={index * 100}>
      <Link
        href={`/services/${service.slug}`}
        className="group relative flex flex-col bg-white border border-green/10 rounded-xl overflow-hidden hover:shadow-xl hover:shadow-green/10 transition-all duration-300 hover:-translate-y-1"
      >
        {/* Image */}
        <div className="relative h-52 overflow-hidden">
          <Image
            src={service.photo}
            alt={service.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              background:
                'linear-gradient(to top, rgba(14,30,22,0.7) 0%, rgba(14,30,22,0) 60%)',
            }}
          />
          {/* Arrow icon — appears on hover */}
          <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
            <svg className="w-3.5 h-3.5 text-green" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7"/>
            </svg>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 flex flex-col flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xl">{service.icon}</span>
            <h3 className="font-heading font-extrabold text-xl uppercase tracking-tight text-dark group-hover:text-green transition-colors duration-300">
              {service.name}
            </h3>
          </div>
          <p className="font-body font-medium text-sm text-gray leading-relaxed mb-4 flex-1">
            {service.description}
          </p>
          {/* Tags */}
          <div className="flex flex-wrap gap-1.5">
            {service.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="text-xs font-heading font-extrabold uppercase tracking-wide text-green bg-green/8 border border-green/15 px-2 py-0.5 rounded"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </AnimateIn>
  )
}

export function Services() {
  const [activeTab, setActiveTab] = useState<Tab>('residential')
  const filtered = services.filter((s) => s.category === activeTab)

  return (
    <section className="py-24 px-5 md:px-10 bg-off">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <AnimateIn direction="left">
              <SectionEyebrow text="Our Services" />
            </AnimateIn>
            <AnimateIn direction="up" delay={150}>
              <h2 className="font-heading font-extrabold text-4xl md:text-5xl uppercase leading-[0.95] text-dark">
                EVERY TRADE.<br />
                <span className="text-green">ONE TEAM.</span>
              </h2>
            </AnimateIn>
          </div>
          <AnimateIn direction="right" delay={200}>
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 text-green font-heading font-extrabold uppercase tracking-widest text-sm border-b-2 border-green/30 hover:border-green pb-1 transition-all duration-300"
            >
              View All Work
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7"/>
              </svg>
            </Link>
          </AnimateIn>
        </div>

        {/* Tabs */}
        <AnimateIn direction="up" delay={100}>
          <div className="flex items-center gap-1 bg-white border border-green/10 rounded-lg p-1 w-fit mb-10">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`font-heading font-extrabold text-xs uppercase tracking-widest px-5 py-2.5 rounded-md transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-green text-white shadow-sm'
                    : 'text-gray hover:text-dark'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </AnimateIn>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((service, i) => (
            <ServiceCard key={service.slug} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
