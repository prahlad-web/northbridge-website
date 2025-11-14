import Link from 'next/link'

export default function Privacy() {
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

      {/* Content */}
      <section className="py-20 sm:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl font-bold mb-8">Privacy Policy</h1>
          
          <div className="prose prose-invert max-w-none space-y-8">
            <div>
              <h2 className="text-3xl font-bold mb-4">1. Introduction</h2>
              <p className="text-foreground/80">
                NorthBridge Performance Media, Inc. ("Company," "we," "us," or "our") operates the website https://northbridgepm.com (the "Site") and provides email marketing and lead generation services (the "Services").
              </p>
              <p className="text-foreground/80 mt-4">
                This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our Services, including any related applications, websites, and tools.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">2. Information We Collect</h2>
              <h3 className="text-2xl font-semibold mb-3 text-accent">Personal Information You Provide</h3>
              <ul className="list-disc list-inside space-y-2 text-foreground/80">
                <li>Contact information (name, email, phone, company)</li>
                <li>Billing and payment information</li>
                <li>Campaign preferences and targeting parameters</li>
                <li>Communications you send us</li>
              </ul>

              <h3 className="text-2xl font-semibold mb-3 text-accent mt-6">Information Collected Automatically</h3>
              <ul className="list-disc list-inside space-y-2 text-foreground/80">
                <li>Usage data and analytics</li>
                <li>Device information and IP addresses</li>
                <li>Cookies and similar tracking technologies</li>
                <li>Log files and server access information</li>
              </ul>

              <h3 className="text-2xl font-semibold mb-3 text-accent mt-6">Third-Party Information</h3>
              <p className="text-foreground/80">
                We may receive information from third parties to verify campaign performance and compliance.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">3. How We Use Your Information</h2>
              <p className="text-foreground/80 mb-4">We use collected information for:</p>
              <ul className="list-disc list-inside space-y-2 text-foreground/80">
                <li>Providing and improving our Services</li>
                <li>Processing payments and managing your account</li>
                <li>Marketing and promotional communications</li>
                <li>Compliance with legal obligations</li>
                <li>Fraud prevention and security</li>
                <li>Analytics and performance monitoring</li>
                <li>Responding to your inquiries</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">4. Information Sharing & Disclosure</h2>
              <p className="text-foreground/80 mb-4">
                We do not sell your personal information. We may share information with:
              </p>
              <ul className="list-disc list-inside space-y-2 text-foreground/80">
                <li>Service providers and contractors</li>
                <li>Affiliate networks for campaign execution</li>
                <li>Legal authorities when required by law</li>
                <li>Business partners with your consent</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">5. Data Security</h2>
              <p className="text-foreground/80">
                We implement industry-standard security measures including encryption, secure servers, and access controls to protect your information. However, no method of transmission over the internet is 100% secure.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">6. Cookies & Tracking Technologies</h2>
              <p className="text-foreground/80">
                We use cookies to enhance your experience, analyze usage, and personalize content. You can control cookie preferences through your browser settings.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">7. Your Privacy Rights</h2>
              <p className="text-foreground/80 mb-4">You have the right to:</p>
              <ul className="list-disc list-inside space-y-2 text-foreground/80">
                <li>Access your personal information</li>
                <li>Request correction of inaccurate data</li>
                <li>Request deletion of your information</li>
                <li>Opt-out of marketing communications</li>
                <li>Data portability (where applicable)</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">8. Retention of Information</h2>
              <p className="text-foreground/80">
                We retain personal information for as long as necessary to provide Services, comply with legal obligations, and resolve disputes. Contact us for specific retention schedules.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">9. Children's Privacy</h2>
              <p className="text-foreground/80">
                Our Services are not directed to individuals under 13. We do not knowingly collect information from children under 13. If we learn we have collected such information, we will delete it promptly.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">10. Contact Us</h2>
              <p className="text-foreground/80">
                For privacy questions or to exercise your rights, contact us at:
              </p>
              <div className="bg-card/50 p-6 rounded-lg mt-4 border border-border">
                <p className="text-foreground font-semibold">NorthBridge Performance Media, Inc.</p>
                <p className="text-foreground/80">Email: privacy@northbridgepm.com</p>
                <p className="text-foreground/80">Response time: 30 days</p>
              </div>
            </div>

            <div className="bg-accent/10 p-6 rounded-lg border border-accent/30">
              <p className="text-foreground/80 text-sm">
                <strong>Last Updated:</strong> November 2025. This Privacy Policy may be updated periodically. We will notify you of material changes via email or on our Site.
              </p>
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
