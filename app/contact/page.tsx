'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Mail, Phone, MapPin, Send } from 'lucide-react'
import { MessageSquare } from "lucide-react";


export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 5000)
    setFormData({ name: '', email: '', company: '', message: '' })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <main className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="text-2xl font-bold text-accent">
            NorthBridge
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link href="/about" className="text-foreground hover:text-accent">
              About
            </Link>
            <Link href="/services" className="text-foreground hover:text-accent">
              Services
            </Link>
            <Link href="/compliance" className="text-foreground hover:text-accent">
              Compliance
            </Link>
            <Link href="/contact" className="text-foreground hover:text-accent">
              Contact
            </Link>
          </div>
          <Link
            href="/contact"
            className="bg-accent text-accent-foreground px-6 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
          >
            Partner With Us
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="py-20 sm:py-32 lg:py-40 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl sm:text-6xl font-bold mb-6 text-balance">
            Let's <span className="text-accent">Connect</span>
          </h1>
          <p className="text-xl text-foreground/80 max-w-3xl">
            Have questions about our services? Ready to partner with NorthBridge? Reach out—we respond quickly.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 sm:py-32 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <h2 className="text-3xl font-bold mb-8">Send us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground placeholder-foreground/50 focus:outline-none focus:border-accent transition-colors"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground placeholder-foreground/50 focus:outline-none focus:border-accent transition-colors"
                    placeholder="your@email.com"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Company</label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground placeholder-foreground/50 focus:outline-none focus:border-accent transition-colors"
                    placeholder="Your company"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg bg-card border border-border text-foreground placeholder-foreground/50 focus:outline-none focus:border-accent transition-colors resize-none"
                    placeholder="Tell us about your campaign goals..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-accent text-accent-foreground px-6 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  <Send className="w-5 h-5" />
                  Send Message
                </button>
              </form>
              {submitted && (
                <div className="mt-4 p-4 bg-accent/20 border border-accent rounded-lg text-accent">
                  Thank you! We've received your message and will respond within 24 hours.
                </div>
              )}
            </div>

            {/* Contact Info */}
            <div>
              <h2 className="text-3xl font-bold mb-8">Contact Information</h2>
              <div className="space-y-8">
                <div className="p-8 rounded-2xl border border-border bg-card/50 backdrop-blur-sm">
                  <div className="flex gap-4 items-start">
                    <Mail className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-2">Email</h3>
                      <a href="mailto:anjalitiwari5671@outlook.com" className="text-foreground/80 hover:text-accent transition-colors">
                        anjalitiwari5671@outlook.com
                      </a>
                    </div>
                  </div>
                </div>

                <div className="p-8 rounded-2xl border border-border bg-card/50 backdrop-blur-sm">
  <div className="flex gap-4 items-start">
    <MessageSquare className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
    <div>
      <h3 className="font-semibold mb-2">Microsoft Teams</h3>
      <a
        href="https://teams.microsoft.com/l/chat/0/0?users=anjalitiwari5671@outlook.com"
        className="text-foreground/80 hover:text-accent transition-colors"
        target="_blank"
      >
        Connect on Teams
      </a>
    </div>
  </div>
</div>


                <div className="p-8 rounded-2xl border border-border bg-card/50 backdrop-blur-sm">
                  <div className="flex gap-4 items-start">
                    <MapPin className="w-6 h-6 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold mb-2">Location</h3>
                      <p className="text-foreground/80">
                        Delaware, United States<br />
                        Serving affiliate networks worldwide
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-6 rounded-2xl border border-accent/30 bg-accent/10">
                  <h3 className="font-semibold mb-3 text-accent">Response Commitment</h3>
                  <p className="text-foreground/80 text-sm">
                    We respond to all partnership inquiries within 24 hours. Your success is our priority.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card/30 backdrop-blur-sm py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-bold text-accent mb-4">NorthBridge</h3>
              <p className="text-foreground/70">Premium US-based email marketing and lead generation for performance-driven campaigns.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Company</h4>
              <ul className="space-y-2">
                <li><Link href="/about" className="text-foreground/70 hover:text-accent transition-colors">About Us</Link></li>
                <li><Link href="/services" className="text-foreground/70 hover:text-accent transition-colors">Services</Link></li>
                <li><Link href="/contact" className="text-foreground/70 hover:text-accent transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Legal</h4>
              <ul className="space-y-2">
                <li><Link href="/compliance" className="text-foreground/70 hover:text-accent transition-colors">Compliance</Link></li>
                <li><Link href="/privacy" className="text-foreground/70 hover:text-accent transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="text-foreground/70 hover:text-accent transition-colors">Terms & Conditions</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4 text-foreground">Connect</h4>
              <ul className="space-y-2">
                <li><a href="https://linkedin.com" className="text-foreground/70 hover:text-accent transition-colors">LinkedIn</a></li>
                <li><a href="https://twitter.com" className="text-foreground/70 hover:text-accent transition-colors">Twitter/X</a></li>
                <li><a href="https://instagram.com" className="text-foreground/70 hover:text-accent transition-colors">Instagram</a></li>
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
