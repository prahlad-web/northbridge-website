'use client'

import Link from 'next/link'
import { Mail, Users, Settings, TrendingUp, Zap, CheckCircle2 } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export default function Services() {
  const [isVisible, setIsVisible] = useState<{ [key: string]: boolean }>({})
  const elementsRef = useRef<{ [key: string]: HTMLElement | null }>({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({
              ...prev,
              [entry.target.id]: true,
            }))
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 }
    )

    Object.values(elementsRef.current).forEach((el) => {
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl smooth-transition">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-accent">
            NorthBridge
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/about" className="text-foreground hover:text-accent smooth-transition">
              About
            </Link>
            <Link href="/services" className="text-foreground hover:text-accent smooth-transition">
              Services
            </Link>
            <Link href="/compliance" className="text-foreground hover:text-accent smooth-transition">
              Compliance
            </Link>
            <Link href="/contact" className="text-foreground hover:text-accent smooth-transition">
              Contact
            </Link>
          </div>
          <Link
            href="/contact"
            className="bg-accent text-accent-foreground px-6 py-2 rounded-lg font-medium hover:opacity-90 smooth-transition"
          >
            Partner With Us
          </Link>
        </div>
      </nav>

      {/* Hero - Added background image with parallax */}
      <section className="relative py-20 sm:py-32 lg:py-40 border-b border-border overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'url(/placeholder.svg?height=1000&width=1600&query=service%20delivery%20professional)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundAttachment: 'fixed',
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-background to-background"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div
            id="services-hero-title"
            ref={(el) => {
              if (el) elementsRef.current['services-hero-title'] = el
            }}
            className={`transform transition-all duration-1000 ${
              isVisible['services-hero-title'] ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'
            }`}
          >
            <h1 className="text-5xl sm:text-6xl font-bold mb-6 text-balance">
              Our <span className="text-accent">Services</span>
            </h1>
          </div>

          <div
            id="services-hero-desc"
            ref={(el) => {
              if (el) elementsRef.current['services-hero-desc'] = el
            }}
            className={`transform transition-all duration-1000 delay-100 ${
              isVisible['services-hero-desc'] ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'
            }`}
          >
            <p className="text-xl text-foreground/80 max-w-3xl">
              Comprehensive email marketing and lead generation solutions designed to deliver consistent, high-quality performance for your CPA/CPL campaigns.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid - Enhanced with 3D effects and staggered animations */}
      <section className="py-20 sm:py-32 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                icon: Mail,
                title: 'Email Traffic Campaigns',
                description: 'High-converting email sequences targeted to engaged audiences across your desired niches. We handle segmentation, optimization, and compliance.',
                features: ['Segmented email lists', 'Creative optimization', 'A/B testing', 'CAN-SPAM compliant flows', 'Real-time analytics'],
              },
              {
                icon: Users,
                title: 'CPL Lead Generation',
                description: 'Quality-focused lead generation with verified subscriber data. Perfect for brands and networks seeking engaged prospects.',
                features: ['Verified leads', 'Multi-step qualification', 'Fast delivery', 'High-intent audiences', 'Fraud detection'],
              },
              {
                icon: Settings,
                title: 'List Management & Segmentation',
                description: 'Ongoing list hygiene, audience segmentation, and engagement tracking to maintain peak performance and deliverability.',
                features: ['List hygiene', 'Segment analysis', 'Engagement monitoring', 'Suppression lists', 'Quarterly audits'],
              },
              {
                icon: TrendingUp,
                title: 'Custom Campaign Funnels',
                description: 'Opt-in funnels designed to maximize subscriber acquisition while maintaining compliance and subscriber quality.',
                features: ['Landing page optimization', 'Multi-step verification', 'Double opt-in', 'Incentive management', 'Conversion tracking'],
              },
              {
                icon: Zap,
                title: 'Creative Optimization & A/B Testing',
                description: 'Data-driven creative testing and optimization to continuously improve your campaign performance and EPC.',
                features: ['Subject line testing', 'Content variations', 'Send time optimization', 'Performance analysis', 'Recommendation reporting'],
              },
              {
                icon: CheckCircle2,
                title: 'US Audience Segmentation',
                description: 'Advanced demographic and psychographic segmentation to target specific consumer segments with precision.',
                features: ['Demographic targeting', 'Interest-based segments', 'Purchase behavior', 'Geographic precision', 'Seasonal segments'],
              },
            ].map((service, i) => {
              const Icon = service.icon
              return (
                <div
                  key={i}
                  id={`service-${i}`}
                  ref={(el) => {
                    if (el) elementsRef.current[`service-${i}`] = el
                  }}
                  className={`card-3d p-8 rounded-2xl border border-border bg-card/50 backdrop-blur-sm hover:border-accent/50 transform transition-all duration-1000 ${
                    isVisible[`service-${i}`]
                      ? 'animate-fade-in-up'
                      : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <Icon className="w-12 h-12 text-accent mb-4 group-hover:scale-110 smooth-transition" />
                  <h3 className="text-2xl font-bold mb-2">{service.title}</h3>
                  <p className="text-foreground/70 mb-6">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((feature, j) => (
                      <li key={j} className="flex items-center gap-2 text-sm text-foreground/80 hover:text-foreground smooth-transition">
                        <div className="w-1.5 h-1.5 bg-accent rounded-full flex-shrink-0"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Process - Enhanced with background and animations */}
      <section className="py-20 sm:py-32 border-b border-border bg-gradient-to-r from-primary/50 to-background relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'url(/placeholder.svg?height=600&width=1200&query=workflow%20process%20steps)',
              backgroundSize: 'cover',
            }}
          ></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div
            id="process-title"
            ref={(el) => {
              if (el) elementsRef.current['process-title'] = el
            }}
            className={`transform transition-all duration-1000 ${
              isVisible['process-title'] ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'
            }`}
          >
            <h2 className="text-4xl font-bold mb-12 text-center">How We Work</h2>
          </div>

          <div className="space-y-8">
            {[
              { step: '01', title: 'Discovery & Planning', description: 'We understand your vertical, audience, and performance goals. We recommend ideal list segments and campaign structure.' },
              { step: '02', title: 'Campaign Setup', description: 'Full campaign configuration including list segmentation, creative review for compliance, and funnel optimization.' },
              { step: '03', title: 'Launch & Monitor', description: 'We launch at controlled volumes with real-time monitoring. Daily optimization ensures peak performance from day one.' },
              { step: '04', title: 'Scale & Optimize', description: 'Based on performance data, we gradually scale volume while continuously A/B testing and refining creative.' },
              { step: '05', title: 'Reporting & Support', description: 'Transparent daily reporting, weekly optimization calls, and ongoing support to maximize your ROI.' },
            ].map((item, i) => (
              <div
                key={i}
                id={`process-item-${i}`}
                ref={(el) => {
                  if (el) elementsRef.current[`process-item-${i}`] = el
                }}
                className={`flex gap-6 p-6 rounded-xl border border-border bg-card/30 backdrop-blur-sm hover:bg-card/50 hover:border-accent/50 smooth-transition transform transition-all duration-1000 ${
                  isVisible[`process-item-${i}`]
                    ? 'animate-fade-in-right'
                    : 'opacity-0 translate-x-10'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="text-4xl font-bold text-accent flex-shrink-0">{item.step}</div>
                <div>
                  <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                  <p className="text-foreground/70">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-32 border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            id="services-cta-title"
            ref={(el) => {
              if (el) elementsRef.current['services-cta-title'] = el
            }}
            className={`transform transition-all duration-1000 ${
              isVisible['services-cta-title'] ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'
            }`}
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-balance">
              Ready to <span className="text-accent">Get Started?</span>
            </h2>
          </div>

          <div
            id="services-cta-desc"
            ref={(el) => {
              if (el) elementsRef.current['services-cta-desc'] = el
            }}
            className={`transform transition-all duration-1000 delay-100 ${
              isVisible['services-cta-desc'] ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'
            }`}
          >
            <p className="text-xl text-foreground/70 mb-8">Contact us to discuss which services are right for your campaign goals.</p>
          </div>

          <div
            id="services-cta-button"
            ref={(el) => {
              if (el) elementsRef.current['services-cta-button'] = el
            }}
            className={`transform transition-all duration-1000 delay-200 ${
              isVisible['services-cta-button'] ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'
            }`}
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-lg font-semibold hover:opacity-90 smooth-transition text-lg shadow-lg shadow-accent/30 hover:shadow-xl hover:shadow-accent/40 hover:scale-105"
            >
              Schedule a Call
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/50 backdrop-blur-xl py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-bold text-accent mb-4">NorthBridge</h3>
              <p className="text-foreground/70">Premium US-based email marketing and lead generation for performance-driven campaigns.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Company</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/about" className="text-foreground/70 hover:text-accent smooth-transition">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="text-foreground/70 hover:text-accent smooth-transition">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="text-foreground/70 hover:text-accent smooth-transition">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Legal</h4>
              <ul className="space-y-2">
                <li>
                  <Link href="/compliance" className="text-foreground/70 hover:text-accent smooth-transition">
                    Compliance
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="text-foreground/70 hover:text-accent smooth-transition">
                    Privacy Policy
                  </Link>
                </li>
                <li>
                  <Link href="/terms" className="text-foreground/70 hover:text-accent smooth-transition">
                    Terms & Conditions
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Connect</h4>
              <ul className="space-y-2">
                <li>
                  <a href="#" className="text-foreground/70 hover:text-accent smooth-transition">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="#" className="text-foreground/70 hover:text-accent smooth-transition">
                    Twitter/X
                  </a>
                </li>
                <li>
                  <a href="#" className="text-foreground/70 hover:text-accent smooth-transition">
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center text-foreground/60 text-sm">
              <p>&copy; 2025 NorthBridge Performance Media. All rights reserved.</p>
              <p>Committed to compliance, quality, and performance.</p>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
