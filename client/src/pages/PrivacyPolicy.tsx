import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Badge } from '@/components/ui/badge';

export default function PrivacyPolicy() {
  const currentDate = new Date().toLocaleDateString('en-AU', { year: 'numeric', month: 'long', day: 'numeric' });

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="py-16 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <Badge className="mb-4">Legal</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Privacy Policy
              </h1>
              <p className="text-xl text-muted-foreground">
                Last updated: {currentDate}
              </p>
            </div>
          </div>
        </section>

        {/* Content */}
        <section className="py-16">
          <div className="container">
            <div className="max-w-4xl mx-auto prose prose-slate max-w-none">
              
              <h2>1. Introduction</h2>
              <p>
                ANAXA ("we", "our", or "us") is committed to protecting your privacy and complying with the Australian Privacy Act 1988 (Cth) and the Australian Privacy Principles (APPs). This Privacy Policy explains how we collect, use, disclose, and protect your personal information when you use our AI-powered lead intelligence platform.
              </p>
              <p>
                <strong>Entity Details:</strong><br />
                ANAXA<br />
                Email: info@anaxa.au<br />
                Website: anaxa.au
              </p>

              <h2>2. Information We Collect</h2>
              
              <h3>2.1 Information You Provide</h3>
              <p>When you register for ANAXA, we collect:</p>
              <ul>
                <li><strong>Account Information:</strong> Name, email address, company name, job title, phone number</li>
                <li><strong>Billing Information:</strong> Credit card details (processed securely through third-party payment processors), billing address</li>
                <li><strong>Profile Information:</strong> Industry preferences, target sectors, geographic focus areas</li>
                <li><strong>Communications:</strong> Messages you send us via email, support tickets, or feedback forms</li>
              </ul>

              <h3>2.2 Information We Collect Automatically</h3>
              <p>When you use ANAXA, we automatically collect:</p>
              <ul>
                <li><strong>Usage Data:</strong> Pages viewed, features used, time spent on platform, search queries</li>
                <li><strong>Device Information:</strong> IP address, browser type, operating system, device identifiers</li>
                <li><strong>Cookies and Tracking:</strong> Session cookies, analytics cookies (see Section 8)</li>
              </ul>

              <h3>2.3 Business Contact Information We Aggregate</h3>
              <p>ANAXA collects publicly available business contact information from sources including:</p>
              <ul>
                <li>ASX company announcements and filings</li>
                <li>DMIRS (Department of Mines, Industry Regulation and Safety) public records</li>
                <li>Government tender databases (AusTender, Tenders WA)</li>
                <li>Company websites and press releases</li>
                <li>LinkedIn public profiles</li>
                <li>Industry publications and news articles</li>
              </ul>
              <p>
                This information includes: business names, job titles, work email addresses, company phone numbers, and project details. We do NOT collect personal phone numbers, home addresses, or sensitive personal information.
              </p>

              <h2>3. How We Use Your Information</h2>
              <p>We use your personal information for the following purposes:</p>
              
              <h3>3.1 Service Delivery</h3>
              <ul>
                <li>Provide access to the ANAXA platform and deliver weekly lead intelligence</li>
                <li>Personalize your feed based on your industry preferences and filters</li>
                <li>Integrate with your CRM system (if you connect one)</li>
                <li>Process payments and manage subscriptions</li>
              </ul>

              <h3>3.2 Communication</h3>
              <ul>
                <li>Send you weekly lead digests and platform updates</li>
                <li>Respond to your support requests and inquiries</li>
                <li>Notify you of account changes, billing issues, or service interruptions</li>
                <li>Send marketing communications (you can opt out anytime)</li>
              </ul>

              <h3>3.3 Improvement and Analytics</h3>
              <ul>
                <li>Analyze platform usage to improve features and user experience</li>
                <li>Train our AI models to improve lead accuracy (using aggregated, anonymized data only)</li>
                <li>Conduct research and development for new features</li>
              </ul>

              <h3>3.4 Legal and Security</h3>
              <ul>
                <li>Comply with legal obligations and respond to lawful requests</li>
                <li>Detect, prevent, and address fraud, security issues, or technical problems</li>
                <li>Enforce our Terms of Service and protect our rights</li>
              </ul>

              <h2>4. Legal Basis for Processing (APP 3)</h2>
              <p>We process your personal information under the following lawful bases:</p>
              <ul>
                <li><strong>Consent:</strong> You provide explicit consent when you create an account and agree to our Terms of Service</li>
                <li><strong>Contract Performance:</strong> Processing is necessary to deliver the services you've subscribed to</li>
                <li><strong>Legitimate Interests:</strong> We collect publicly available business contact information for B2B prospecting purposes, which is a legitimate business interest under APP 6.2</li>
                <li><strong>Legal Compliance:</strong> We process data to comply with Australian tax, accounting, and regulatory requirements</li>
              </ul>

              <h2>5. How We Share Your Information</h2>
              <p>We do NOT sell, rent, or trade your personal information. We only share your data in the following limited circumstances:</p>

              <h3>5.1 Service Providers</h3>
              <p>We share data with trusted third-party providers who help us operate ANAXA:</p>
              <ul>
                <li><strong>Payment Processors:</strong> Stripe (for credit card processing)</li>
                <li><strong>Cloud Hosting:</strong> AWS (for data storage and platform hosting)</li>
                <li><strong>Email Services:</strong> SendGrid or similar (for transactional emails)</li>
                <li><strong>Analytics:</strong> Google Analytics (anonymized usage data)</li>
              </ul>
              <p>All service providers are contractually required to protect your data and use it only for the purposes we specify.</p>

              <h3>5.2 CRM Integrations</h3>
              <p>
                If you connect your CRM (Salesforce, HubSpot, etc.), we will share lead data with your CRM platform as instructed by you. You control what data is synced and can disconnect at any time.
              </p>

              <h3>5.3 Legal Requirements</h3>
              <p>We may disclose your information if required by law, court order, or government request, or to protect our legal rights and safety.</p>

              <h3>5.4 Business Transfers</h3>
              <p>
                If ANAXA is acquired, merged, or sold, your personal information may be transferred to the new owner. We will notify you via email before any such transfer.
              </p>

              <h2>6. Data Security (APP 11)</h2>
              <p>We implement industry-standard security measures to protect your personal information:</p>
              <ul>
                <li><strong>Encryption:</strong> All data is encrypted in transit (TLS 1.3) and at rest (AES-256)</li>
                <li><strong>Access Controls:</strong> Only authorized personnel can access personal data, with role-based permissions</li>
                <li><strong>Regular Audits:</strong> We conduct security audits and vulnerability assessments</li>
                <li><strong>Secure Infrastructure:</strong> Data is hosted on AWS with multi-factor authentication and firewall protection</li>
              </ul>
              <p>
                However, no system is 100% secure. If you believe your account has been compromised, contact us immediately at info@anaxa.au.
              </p>

              <h2>7. Data Retention (APP 11.2)</h2>
              <p>We retain your personal information for as long as necessary to provide our services and comply with legal obligations:</p>
              <ul>
                <li><strong>Account Data:</strong> Retained while your account is active, plus 7 years after closure (for tax/accounting compliance)</li>
                <li><strong>Lead Data:</strong> Publicly sourced business contact information is retained indefinitely unless a contact opts out</li>
                <li><strong>Usage Logs:</strong> Retained for 12 months for security and analytics purposes</li>
                <li><strong>Marketing Communications:</strong> Retained until you unsubscribe</li>
              </ul>
              <p>You can request deletion of your account data at any time (see Section 10).</p>

              <h2>8. Cookies and Tracking Technologies</h2>
              <p>ANAXA uses cookies and similar technologies to improve your experience:</p>
              <ul>
                <li><strong>Essential Cookies:</strong> Required for login, session management, and platform functionality (cannot be disabled)</li>
                <li><strong>Analytics Cookies:</strong> Google Analytics to track usage patterns (anonymized)</li>
                <li><strong>Preference Cookies:</strong> Remember your settings and filters</li>
              </ul>
              <p>
                You can control cookies through your browser settings. Disabling cookies may affect platform functionality.
              </p>

              <h2>9. Third-Party Links</h2>
              <p>
                ANAXA includes links to external sources (ASX announcements, company websites, news articles). We are not responsible for the privacy practices of these third-party sites. Please review their privacy policies before providing any personal information.
              </p>

              <h2>10. Your Rights (APPs 6, 12, 13)</h2>
              <p>Under the Australian Privacy Act, you have the following rights:</p>

              <h3>10.1 Access and Correction (APP 12)</h3>
              <p>
                You can request access to your personal information or request corrections by emailing info@anaxa.au. We will respond within 30 days.
              </p>

              <h3>10.2 Opt-Out of Marketing</h3>
              <p>
                You can unsubscribe from marketing emails by clicking "Unsubscribe" in any email or contacting info@anaxa.au.
              </p>

              <h3>10.3 Data Portability</h3>
              <p>
                You can export your account data and leads as CSV or JSON from your account settings.
              </p>

              <h3>10.4 Account Deletion</h3>
              <p>
                You can request deletion of your account and personal data by emailing info@anaxa.au. We will delete your data within 30 days, except where retention is required by law.
              </p>

              <h3>10.5 Opt-Out for Business Contacts</h3>
              <p>
                If you are a business contact whose information appears in ANAXA leads and wish to opt out, email info@anaxa.au with your name, company, and role. We will remove you from our database within 48 hours.
              </p>

              <h2>11. Children's Privacy</h2>
              <p>
                ANAXA is a B2B service intended for business professionals. We do not knowingly collect personal information from individuals under 18 years of age. If we discover we have collected data from a minor, we will delete it immediately.
              </p>

              <h2>12. International Data Transfers</h2>
              <p>
                Your data is primarily stored in Australia (AWS Sydney region). Some service providers (e.g., Stripe, Google Analytics) may process data outside Australia. We ensure all international transfers comply with APP 8 by using providers with adequate data protection safeguards.
              </p>

              <h2>13. Changes to This Privacy Policy</h2>
              <p>
                We may update this Privacy Policy from time to time. We will notify you of material changes via email or a prominent notice on the platform. Your continued use of ANAXA after changes constitutes acceptance of the updated policy.
              </p>

              <h2>14. Complaints and Contact</h2>
              <p>
                If you have questions, concerns, or complaints about this Privacy Policy or our data practices, please contact us:
              </p>
              <p>
                <strong>Email:</strong> info@anaxa.au<br />
                <strong>Response Time:</strong> We aim to respond within 4 business hours
              </p>
              <p>
                If you are not satisfied with our response, you have the right to lodge a complaint with the Office of the Australian Information Commissioner (OAIC):
              </p>
              <p>
                <strong>OAIC Website:</strong> <a href="https://www.oaic.gov.au" target="_blank" rel="noopener noreferrer">www.oaic.gov.au</a><br />
                <strong>Phone:</strong> 1300 363 992
              </p>

              <hr className="my-8" />

              <p className="text-sm text-muted-foreground">
                <strong>Document Version:</strong> 1.0<br />
                <strong>Last Updated:</strong> {currentDate}<br />
                <strong>Effective Date:</strong> {currentDate}
              </p>

            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
