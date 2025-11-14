import Link from 'next/link'
import { Shield, CheckCircle2 } from 'lucide-react'

export default function Compliance() {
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
          <div className="flex items-center gap-4 mb-6">
            <Shield className="w-12 h-12 text-accent" />
            <h1 className="text-5xl sm:text-6xl font-bold">
              Compliance & <span className="text-accent">Regulatory Standards</span>
            </h1>
          </div>
          <p className="text-xl text-foreground/80 max-w-3xl">
            Compliance isn't optional for us—it's foundational. We maintain strict adherence to all major regulatory frameworks governing email marketing and lead generation.
          </p>
        </div>
      </section>

      {/* CAN-SPAM */}
      <section className="py-20 sm:py-32 border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-8 flex items-center gap-3">
            <CheckCircle2 className="w-10 h-10 text-accent" />
            CAN-SPAM Compliance
          </h2>
          <div className="p-8 rounded-2xl border border-border bg-card/50 backdrop-blur-sm mb-8">
            <p className="text-foreground/80 mb-6">We ensure full compliance with the Controlling the Assault of Non-Solicited Pornography and Marketing (CAN-SPAM) Act:</p>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <span className="text-accent font-bold">✓</span>
                <div>
                  <strong>Clear Sender Information</strong>
                  <p className="text-foreground/70">All emails include honest and accurate sender identification.</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">✓</span>
                <div>
                  <strong>Truthful Subject Lines</strong>
                  <p className="text-foreground/70">Subject lines clearly reflect email content without deception.</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">✓</span>
                <div>
                  <strong>Unsubscribe Mechanism</strong>
                  <p className="text-foreground/70">One-click unsubscribe links prominently displayed in all emails.</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">✓</span>
                <div>
                  <strong>Opt-Out Processing</strong>
                  <p className="text-foreground/70">Honor all opt-out requests within 48 hours or less.</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">✓</span>
                <div>
                  <strong>Physical Address</strong>
                  <p className="text-foreground/70">Include valid physical mailing address in all campaigns.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* TCPA */}
      <section className="py-20 sm:py-32 border-b border-border bg-gradient-to-r from-primary/40 to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-8 flex items-center gap-3">
            <CheckCircle2 className="w-10 h-10 text-accent" />
            TCPA Compliance
          </h2>
          <div className="p-8 rounded-2xl border border-border bg-card/50 backdrop-blur-sm mb-8">
            <p className="text-foreground/80 mb-6">For lead generation campaigns, we maintain full compliance with the Telephone Consumer Protection Act (TCPA):</p>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <span className="text-accent font-bold">✓</span>
                <div>
                  <strong>Explicit Written Consent</strong>
                  <p className="text-foreground/70">All lead subscribers provide written consent before receiving marketing communications.</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">✓</span>
                <div>
                  <strong>Do Not Call Registry Compliance</strong>
                  <p className="text-foreground/70">Scrubbed against national and state do-not-call lists.</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">✓</span>
                <div>
                  <strong>SMS & Messaging Rules</strong>
                  <p className="text-foreground/70">Strict adherence to SMS messaging rules, timing restrictions, and consent requirements.</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">✓</span>
                <div>
                  <strong>Consent Documentation</strong>
                  <p className="text-foreground/70">Full documentation of consent with timestamps available for audit.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* GDPR */}
      <section className="py-20 sm:py-32 border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-8 flex items-center gap-3">
            <CheckCircle2 className="w-10 h-10 text-accent" />
            GDPR Compliance
          </h2>
          <div className="p-8 rounded-2xl border border-border bg-card/50 backdrop-blur-sm mb-8">
            <p className="text-foreground/80 mb-6">While primarily US-focused, we maintain strict GDPR compliance for European audience segments:</p>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <span className="text-accent font-bold">✓</span>
                <div>
                  <strong>Lawful Basis for Processing</strong>
                  <p className="text-foreground/70">Clear lawful basis documented for all personal data processing.</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">✓</span>
                <div>
                  <strong>Data Subject Rights</strong>
                  <p className="text-foreground/70">Full support for data access, portability, erasure, and rectification requests.</p>
                </div>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">✓</span>
                <div>
                  <strong>Data Processing Agreements</strong>
                  <p className="text-foreground/70">DPAs in place for all processing activities and third-party vendors.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Quality Assurance */}
      <section className="py-20 sm:py-32 border-b border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-8">Quality Assurance Standards</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'List Verification',
                items: ['Double opt-in verification', 'Email validation at signup', 'Monthly re-engagement campaigns', 'Bounce monitoring & suppression']
              },
              {
                title: 'Data Security',
                items: ['Encrypted data transmission', 'Secure storage protocols', 'Regular security audits', 'GDPR-compliant data retention']
              },
              {
                title: 'Campaign Monitoring',
                items: ['Spam complaint tracking', 'Delivery rate monitoring', 'ISP reputation management', 'Real-time performance analytics']
              },
              {
                title: 'Fraud Prevention',
                items: ['Bot detection systems', 'Suspicious activity monitoring', 'IP reputation checks', 'Manual review processes']
              }
            ].map((category, i) => (
              <div key={i} className="p-8 rounded-xl border border-border bg-card/30 backdrop-blur-sm">
                <h3 className="text-xl font-bold text-accent mb-4">{category.title}</h3>
                <ul className="space-y-2">
                  {category.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-2 text-foreground/80">
                      <div className="w-1.5 h-1.5 bg-accent rounded-full"></div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 sm:py-32 border-b border-border bg-gradient-to-r from-primary/40 to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-8">Our Commitment</h2>
          <p className="text-xl text-foreground/80 mb-8">Compliance is not a checkbox—it's core to how we operate. We undergo regular audits, maintain detailed compliance documentation, and actively monitor regulatory developments to ensure we remain ahead of industry standards.</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-accent text-accent-foreground px-8 py-4 rounded-lg font-semibold hover:opacity-90 transition-opacity text-lg"
          >
            Discuss Compliance with Our Team
          </Link>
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
                <li><a href="#" className="text-foreground/70 hover:text-accent transition-colors">LinkedIn</a></li>
                <li><a href="#" className="text-foreground/70 hover:text-accent transition-colors">Twitter/X</a></li>
                <li><a href="#" className="text-foreground/70 hover:text-accent transition-colors">Instagram</a></li>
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
