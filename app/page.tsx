'use client'

import Link from 'next/link'
import { ArrowRight, Shield, TrendingUp, Users, CheckCircle2, Mail, Zap } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export default function Home() {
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
      { threshold: 0.1, rootMargin: '50px' }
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
          <Link href="/" className="text-2xl font-bold text-accent hover:text-accent/80 smooth-transition">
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
            className="bg-accent text-accent-foreground px-6 py-2 rounded-lg font-medium hover:opacity-90 smooth-transition hover:shadow-lg hover:shadow-accent/20"
          >
            Partner With Us
          </Link>
        </div>
      </nav>

      {/* Hero Section - Enhanced with parallax background image and advanced animations */}
      <section className="relative overflow-hidden py-24 sm:py-40 lg:py-48 min-h-screen flex items-center justify-center">
        {/* Hero Background with parallax */}
        <div className="absolute inset-0 -z-10">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{
              backgroundImage:
                'url(/placeholder.svg?height=1200&width=1920&query=luxury%20business%20office%20modern%20elegant%20blue%20gold)',
              backgroundAttachment: 'fixed',
              backgroundPosition: '50% 50%',
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-background to-background"></div>
          <div className="absolute top-1/4 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-accent/3 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div
            id="hero-title"
            ref={(el) => {
              if (el) elementsRef.current['hero-title'] = el
            }}
            className={`mb-6 transform transition-all duration-1000 ${
              isVisible['hero-title'] ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'
            }`}
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-foreground mb-6 text-balance leading-tight">
              US Email Traffic & <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-accent/80 to-accent">Performance Marketing</span>
            </h1>
          </div>

          <div
            id="hero-description"
            ref={(el) => {
              if (el) elementsRef.current['hero-description'] = el
            }}
            className={`mb-8 transform transition-all duration-1000 delay-100 ${
              isVisible['hero-description'] ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'
            }`}
          >
            <p className="text-lg sm:text-xl text-foreground/80 max-w-3xl mx-auto mb-8 text-balance">
              We deliver warm, engaged, CAN-SPAM compliant US traffic across multiple consumer niches. Focused on quality, EPC stability, and long-term performance for high-quality CPA/CPL campaigns.
            </p>
          </div>

          <div
            id="hero-cta"
            ref={(el) => {
              if (el) elementsRef.current['hero-cta'] = el
            }}
            className={`transform transition-all duration-1000 delay-200 ${
              isVisible['hero-cta'] ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'
            }`}
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-lg font-semibold hover:opacity-90 smooth-transition text-lg shadow-lg shadow-accent/30 hover:shadow-xl hover:shadow-accent/40 hover:scale-105"
            >
              Partner With Us <ArrowRight className="w-5 h-5 group-hover:translate-x-1 smooth-transition" />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us - Enhanced with staggered animations and 3D card effects */}
      <section className="py-24 sm:py-32 border-t border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            id="why-title"
            ref={(el) => {
              if (el) elementsRef.current['why-title'] = el
            }}
            className={`transform transition-all duration-1000 ${
              isVisible['why-title'] ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'
            }`}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16 text-balance">
              Why Brands & Networks <span className="text-accent">Choose Us</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                icon: Users,
                title: 'US-Based Consumer Email Lists',
                description: '60,000+ active, verified subscribers across diverse consumer segments and industries.',
              },
              {
                icon: TrendingUp,
                title: 'High Deliverability & Segmentation',
                description: 'Warm audiences with proper email list hygiene and advanced segmentation for maximum engagement.',
              },
              {
                icon: Shield,
                title: 'Full Compliance & Opt-Out Control',
                description: 'CAN-SPAM compliant flows with complete opt-out control and transparent unsubscribe mechanisms.',
              },
              {
                icon: Zap,
                title: 'Stable EPC & Zero Fraud Risk',
                description: 'Consistent earnings per click with 100% human traffic. No bots, no fraud, no surprises.',
              },
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <div
                  key={i}
                  id={`why-card-${i}`}
                  ref={(el) => {
                    if (el) elementsRef.current[`why-card-${i}`] = el
                  }}
                  className={`card-3d p-8 rounded-2xl border border-border bg-card/50 backdrop-blur-sm hover:border-accent/50 smooth-transition group transform transition-all duration-1000 ${
                    isVisible[`why-card-${i}`]
                      ? 'animate-fade-in-up'
                      : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <Icon className="w-12 h-12 text-accent mb-4 group-hover:scale-110 smooth-transition" />
                  <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                  <p className="text-foreground/70 group-hover:text-foreground/90 smooth-transition">{item.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Capabilities - Added image and enhanced grid layout with staggered animations */}
      <section className="py-24 sm:py-32 border-t border-border relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div
            className="absolute inset-0 opacity-5"
            style={{
              backgroundImage:
                'url(/placeholder.svg?height=800&width=1200&query=digital%20analytics%20dashboard%20charts%20data)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          ></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            id="capabilities-title"
            ref={(el) => {
              if (el) elementsRef.current['capabilities-title'] = el
            }}
            className={`transform transition-all duration-1000 ${
              isVisible['capabilities-title'] ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'
            }`}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16 text-balance">
              Our <span className="text-accent">Capabilities</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: 'Email Marketing Campaigns', description: 'High-converting email sequences optimized for engagement and conversions.' },
              { title: 'Lead Generation', description: 'Qualified leads from engaged subscribers targeting your ideal demographics.' },
              { title: 'Opt-In Funnels', description: 'Custom funnel optimization to maximize subscriber acquisition and quality.' },
              { title: 'Data Monetization', description: 'Leverage our audience data responsibly for performance-based partnerships.' },
              { title: 'List Management', description: 'Ongoing list hygiene, segmentation, and engagement optimization.' },
              { title: 'Partnership Programs', description: 'Long-term affiliate partnerships with transparent metrics and reliable payouts.' },
            ].map((item, i) => (
              <div
                key={i}
                id={`capability-${i}`}
                ref={(el) => {
                  if (el) elementsRef.current[`capability-${i}`] = el
                }}
                className={`card-3d p-8 rounded-xl border border-border bg-card/30 backdrop-blur-sm hover:bg-card/60 hover:border-accent/50 smooth-transition transform transition-all duration-1000 ${
                  isVisible[`capability-${i}`]
                    ? 'animate-fade-in-up'
                    : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <h3 className="text-xl font-semibold mb-3 text-accent group-hover:text-accent/80 smooth-transition">{item.title}</h3>
                <p className="text-foreground/70 group-hover:text-foreground/80 smooth-transition">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries - Enhanced with image background and pill animations */}
      <section className="py-24 sm:py-32 border-t border-border relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'url(/placeholder.svg?height=600&width=1200&query=professional%20business%20market%20network)',
              backgroundSize: 'cover',
            }}
          ></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            id="industries-title"
            ref={(el) => {
              if (el) elementsRef.current['industries-title'] = el
            }}
            className={`transform transition-all duration-1000 ${
              isVisible['industries-title'] ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'
            }`}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16 text-balance">
              Industries We <span className="text-accent">Work With</span>
            </h2>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {['Health & Wellness', 'Finance', 'Home Improvement', 'Insurance', 'Sweepstakes', 'General Consumer'].map((industry, i) => (
              <div
                key={i}
                id={`industry-${i}`}
                ref={(el) => {
                  if (el) elementsRef.current[`industry-${i}`] = el
                }}
                className={`px-8 py-4 rounded-full border border-accent/50 bg-accent/10 text-foreground font-medium hover:bg-accent/20 hover:border-accent smooth-transition cursor-pointer transform transition-all duration-500 hover:scale-110 hover:shadow-lg hover:shadow-accent/20 ${
                  isVisible[`industry-${i}`]
                    ? 'animate-scale-in'
                    : 'opacity-0 scale-90'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                {industry}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Enhanced with gradient and premium styling */}
      <section className="py-24 sm:py-32 border-t border-border bg-gradient-to-r from-primary/50 via-primary/30 to-background relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div
            id="cta-title"
            ref={(el) => {
              if (el) elementsRef.current['cta-title'] = el
            }}
            className={`transform transition-all duration-1000 ${
              isVisible['cta-title'] ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'
            }`}
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-balance">
              Ready to <span className="text-accent">Scale Your Campaigns?</span>
            </h2>
          </div>

          <div
            id="cta-description"
            ref={(el) => {
              if (el) elementsRef.current['cta-description'] = el
            }}
            className={`transform transition-all duration-1000 delay-100 ${
              isVisible['cta-description'] ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'
            }`}
          >
            <p className="text-xl text-foreground/70 mb-8">Join premium networks and brands who trust us for consistent, high-quality performance marketing.</p>
          </div>

          <div
            id="cta-button"
            ref={(el) => {
              if (el) elementsRef.current['cta-button'] = el
            }}
            className={`transform transition-all duration-1000 delay-200 ${
              isVisible['cta-button'] ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'
            }`}
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-lg font-semibold hover:opacity-90 smooth-transition text-lg shadow-lg shadow-accent/30 hover:shadow-xl hover:shadow-accent/40 hover:scale-105"
            >
              Get Started Today <ArrowRight className="w-5 h-5" />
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
