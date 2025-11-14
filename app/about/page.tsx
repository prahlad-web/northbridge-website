'use client'

import Link from 'next/link'
import { ArrowRight, Award, Target, Users } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'

export default function About() {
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

      {/* Hero - Added background image and enhanced animations */}
      <section className="relative py-20 sm:py-32 lg:py-40 border-b border-border overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                'url(/placeholder.svg?height=1000&width=1600&query=professional%20team%20meeting%20business)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              backgroundAttachment: 'fixed',
            }}
          ></div>
          <div className="absolute inset-0 bg-gradient-to-br from-primary/40 via-background to-background"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div
            id="about-hero-title"
            ref={(el) => {
              if (el) elementsRef.current['about-hero-title'] = el
            }}
            className={`transform transition-all duration-1000 ${
              isVisible['about-hero-title'] ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'
            }`}
          >
            <h1 className="text-5xl sm:text-6xl font-bold mb-6 text-balance">
              About <span className="text-accent">NorthBridge</span>
            </h1>
          </div>

          <div
            id="about-hero-desc"
            ref={(el) => {
              if (el) elementsRef.current['about-hero-desc'] = el
            }}
            className={`transform transition-all duration-1000 delay-100 ${
              isVisible['about-hero-desc'] ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'
            }`}
          >
            <p className="text-xl text-foreground/80 max-w-3xl">
              Since 2020, we've been building trusted relationships with premium CPA/CPL networks by delivering consistent, compliant, high-quality email traffic.
            </p>
          </div>
        </div>
      </section>

      {/* Story - Enhanced layout with image aside and better typography */}
      <section className="py-20 sm:py-32 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div
              id="story-image"
              ref={(el) => {
                if (el) elementsRef.current['story-image'] = el
              }}
              className={`image-reveal rounded-2xl overflow-hidden transform transition-all duration-1000 ${
                isVisible['story-image'] ? 'animate-fade-in-left' : 'opacity-0 -translate-x-10'
              }`}
            >
              <img
                src="/office-team-collaboration-success.jpg"
                alt="NorthBridge team"
                className="w-full h-full object-cover"
              />
            </div>

            <div
              id="story-content"
              ref={(el) => {
                if (el) elementsRef.current['story-content'] = el
              }}
              className={`transform transition-all duration-1000 ${
                isVisible['story-content'] ? 'animate-fade-in-right' : 'opacity-0 translate-x-10'
              }`}
            >
              <h2 className="text-4xl font-bold mb-8">Our Story</h2>
              <div className="space-y-6">
                <p className="text-lg text-foreground/80">
                  NorthBridge Performance Media was founded on a simple belief: performance marketing should be built on trust, compliance, and sustainable quality. We recognized that affiliate networks were tired of unreliable traffic sources with questionable practices.
                </p>
                <p className="text-lg text-foreground/80">
                  We committed to being different. We invested in building a legitimate, compliant email subscriber base of 60,000+ engaged US consumers. Every subscriber was acquired ethically with proper double opt-in verification. Our infrastructure ensures CAN-SPAM compliance, transparent unsubscribe mechanisms, and full GDPR/TCPA adherence.
                </p>
                <p className="text-lg text-foreground/80">
                  Today, we partner with industry-leading networks including Madrivo, Nobby, MaxBounty, ClickDealer, Perform[cb], and Lemonads. Our campaigns consistently deliver stable EPC, zero fraud risk, and long-term ROI for brands and agencies.
                </p>
                <p className="text-lg text-foreground/80">
                  We don't believe in one-off campaigns. We build partnerships. We prove our value through transparent metrics, reliable payouts, and genuine commitment to your success.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values - Enhanced with 3D card effects and staggered animations */}
      <section className="py-20 sm:py-32 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            id="values-title"
            ref={(el) => {
              if (el) elementsRef.current['values-title'] = el
            }}
            className={`transform transition-all duration-1000 ${
              isVisible['values-title'] ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'
            }`}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-center mb-16 text-balance">
              Our <span className="text-accent">Core Values</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Award,
                title: 'Compliance First',
                description: 'We prioritize regulatory adherence. CAN-SPAM, TCPA, GDPR—not just boxes to check, but principles we live by.',
              },
              {
                icon: Target,
                title: 'Quality Over Volume',
                description: 'We choose smaller, engaged audiences over massive lists. Higher quality means better conversions and lasting partnerships.',
              },
              {
                icon: Users,
                title: 'Transparency Always',
                description: 'No hidden metrics. We provide detailed reporting, honest unsubscribe rates, and real-time campaign performance data.',
              },
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <div
                  key={i}
                  id={`value-${i}`}
                  ref={(el) => {
                    if (el) elementsRef.current[`value-${i}`] = el
                  }}
                  className={`card-3d p-8 rounded-2xl border border-border bg-card/50 backdrop-blur-sm hover:border-accent/50 transform transition-all duration-1000 ${
                    isVisible[`value-${i}`]
                      ? 'animate-fade-in-up'
                      : 'opacity-0 translate-y-10'
                  }`}
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <Icon className="w-12 h-12 text-accent mb-4 group-hover:scale-110 smooth-transition" />
                  <h3 className="text-2xl font-bold mb-3">{item.title}</h3>
                  <p className="text-foreground/70">{item.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Partnership Model - Enhanced with background image */}
      <section className="py-20 sm:py-32 border-b border-border bg-gradient-to-r from-primary/50 to-background relative overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <div
            className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'url(/placeholder.svg?height=600&width=1200&query=partnership%20growth%20success)',
              backgroundSize: 'cover',
            }}
          ></div>
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div
            id="partnership-title"
            ref={(el) => {
              if (el) elementsRef.current['partnership-title'] = el
            }}
            className={`transform transition-all duration-1000 ${
              isVisible['partnership-title'] ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'
            }`}
          >
            <h2 className="text-4xl font-bold mb-12">Our Partnership Model</h2>
          </div>

          <div className="space-y-6">
            {[
              { step: '01', title: 'Gradual Scale', desc: 'We start campaigns at controlled volumes and scale based on performance and network feedback.' },
              { step: '02', title: 'Consistent Segmentation', desc: 'Our audience segmentation ensures we can tailor campaigns to your specific vertical and demographics.' },
              { step: '03', title: 'Long-Term Relationships', desc: 'We don\'t maximize short-term profits at your expense. We grow together through sustainable, repeatable campaigns.' },
              { step: '04', title: 'Full Support', desc: 'From creative optimization to A/B testing, we invest in making your campaigns successful.' },
            ].map((item, i) => (
              <div
                key={i}
                id={`partnership-item-${i}`}
                ref={(el) => {
                  if (el) elementsRef.current[`partnership-item-${i}`] = el
                }}
                className={`p-6 rounded-xl border border-border bg-card/30 backdrop-blur-sm hover:bg-card/50 hover:border-accent/50 smooth-transition transform transition-all duration-1000 ${
                  isVisible[`partnership-item-${i}`]
                    ? 'animate-fade-in-right'
                    : 'opacity-0 translate-x-10'
                }`}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <div className="flex gap-4">
                  <div className="text-3xl font-bold text-accent flex-shrink-0">{item.step}</div>
                  <div>
                    <h3 className="text-xl font-semibold text-accent mb-2">{item.title}</h3>
                    <p className="text-foreground/70">{item.desc}</p>
                  </div>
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
            id="about-cta-title"
            ref={(el) => {
              if (el) elementsRef.current['about-cta-title'] = el
            }}
            className={`transform transition-all duration-1000 ${
              isVisible['about-cta-title'] ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'
            }`}
          >
            <h2 className="text-4xl sm:text-5xl font-bold mb-6 text-balance">
              Let's <span className="text-accent">Build Something Together</span>
            </h2>
          </div>

          <div
            id="about-cta-desc"
            ref={(el) => {
              if (el) elementsRef.current['about-cta-desc'] = el
            }}
            className={`transform transition-all duration-1000 delay-100 ${
              isVisible['about-cta-desc'] ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'
            }`}
          >
            <p className="text-xl text-foreground/70 mb-8">Partner with a team that values your success as much as their own.</p>
          </div>

          <div
            id="about-cta-button"
            ref={(el) => {
              if (el) elementsRef.current['about-cta-button'] = el
            }}
            className={`transform transition-all duration-1000 delay-200 ${
              isVisible['about-cta-button'] ? 'animate-fade-in-up' : 'opacity-0 translate-y-10'
            }`}
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-lg font-semibold hover:opacity-90 smooth-transition text-lg shadow-lg shadow-accent/30 hover:shadow-xl hover:shadow-accent/40 hover:scale-105"
            >
              Start a Partnership <ArrowRight className="w-5 h-5" />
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
