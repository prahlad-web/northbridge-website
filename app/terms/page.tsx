import Link from 'next/link'

export default function Terms() {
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
          <h1 className="text-5xl font-bold mb-8">Terms & Conditions</h1>
          
          <div className="prose prose-invert max-w-none space-y-8">
            <div>
              <h2 className="text-3xl font-bold mb-4">1. Agreement to Terms</h2>
              <p className="text-foreground/80">
                By accessing and using the Services provided by NorthBridge Performance Media, Inc., you accept and agree to be bound by the terms and provision of this agreement.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">2. Use License</h2>
              <p className="text-foreground/80 mb-4">
                Permission is granted to temporarily download one copy of the materials (information or software) on NorthBridge's Site for personal, non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc list-inside space-y-2 text-foreground/80">
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose or for any public display</li>
                <li>Attempt to decompile or reverse engineer any software contained on the Site</li>
                <li>Remove any copyright or other proprietary notations from the materials</li>
                <li>Transfer the materials to another person or "mirror" the materials on any other server</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">3. Disclaimer</h2>
              <p className="text-foreground/80">
                The materials on NorthBridge's Site are provided on an 'as is' basis. NorthBridge makes no warranties, expressed or implied, and hereby disclaims and negates all other warranties including, without limitation, implied warranties or conditions of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">4. Limitations</h2>
              <p className="text-foreground/80">
                In no event shall NorthBridge or its suppliers be liable for any damages (including, without limitation, damages for loss of data or profit, or due to business interruption) arising out of the use or inability to use the materials on NorthBridge's Site, even if NorthBridge or an authorized representative has been notified orally or in writing of the possibility of such damage.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">5. Accuracy of Materials</h2>
              <p className="text-foreground/80">
                The materials appearing on NorthBridge's Site could include technical, typographical, or photographic errors. NorthBridge does not warrant that any of the materials on its Site are accurate, complete, or current. NorthBridge may make changes to the materials contained on its Site at any time without notice.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">6. Materials on Site</h2>
              <p className="text-foreground/80">
                NorthBridge has not reviewed all of the sites linked to its website and is not responsible for the contents of any such linked site. The inclusion of any link does not imply endorsement by NorthBridge of the site. Use of any such linked website is at the user's own risk.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">7. Modifications</h2>
              <p className="text-foreground/80">
                NorthBridge may revise these terms of service for its Site at any time without notice. By using this Site, you are agreeing to be bound by the then current version of these terms of service.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">8. Acceptable Use Policy</h2>
              <p className="text-foreground/80 mb-4">
                You agree not to use the Services to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-foreground/80">
                <li>Engage in any unlawful or illegal activities</li>
                <li>Violate CAN-SPAM, TCPA, GDPR, or other applicable regulations</li>
                <li>Send unsolicited communications or spam</li>
                <li>Engage in fraud, phishing, or deceptive practices</li>
                <li>Violate intellectual property rights</li>
                <li>Harass, threaten, or defame any individual or entity</li>
                <li>Conduct any harmful or malicious activities</li>
              </ul>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">9. Data Handling & FTC Compliance</h2>
              <p className="text-foreground/80">
                All data handling and campaign execution must comply with FTC guidelines. Partner is responsible for ensuring all claims made in campaigns are truthful, substantiated, and comply with FTC regulations. NorthBridge reserves the right to audit campaigns for compliance.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">10. CAN-SPAM Adherence</h2>
              <p className="text-foreground/80">
                All campaigns must comply with the CAN-SPAM Act. This includes clear sender information, truthful subject lines, visible unsubscribe links, and prompt opt-out handling. Non-compliance may result in immediate termination of services.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">11. Limitation of Liability</h2>
              <p className="text-foreground/80">
                Except where prohibited by law, in no event shall NorthBridge be liable for any special, indirect, punitive, or consequential damages whatsoever resulting from any loss, which by way of example, but not limited to: loss of profit, loss of use, loss of data, or interruption of business.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">12. Indemnification</h2>
              <p className="text-foreground/80">
                Partner agrees to defend, indemnify, and hold harmless NorthBridge from any and all claims arising out of Partner's use of the Services or violation of this Agreement.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">13. Termination</h2>
              <p className="text-foreground/80">
                NorthBridge reserves the right to terminate services immediately for any violation of this Agreement, applicable law, or compliance standards.
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold mb-4">14. Governing Law</h2>
              <p className="text-foreground/80">
                These terms and conditions are governed by and construed in accordance with the laws of the United States and the State of Delaware, and you irrevocably submit to the exclusive jurisdiction of the courts in that location.
              </p>
            </div>

            <div className="bg-accent/10 p-6 rounded-lg border border-accent/30">
              <p className="text-foreground/80 text-sm">
                <strong>Last Updated:</strong> November 2025. These Terms & Conditions may be updated periodically. Your continued use of the Services following the posting of revised Terms means that you accept and agree to the changes.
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
