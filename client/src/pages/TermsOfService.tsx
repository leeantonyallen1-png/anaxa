import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Badge } from '@/components/ui/badge';

export default function TermsOfService() {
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
                Terms of Service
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
              
              <h2>1. Agreement to Terms</h2>
              <p>
                By accessing or using ANAXA ("the Service", "Platform", or "we"), you agree to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms, you may not use the Service.
              </p>
              <p>
                These Terms constitute a legally binding agreement between you ("User", "you", or "your") and ANAXA. Please read them carefully.
              </p>

              <h2>2. Description of Service</h2>
              <p>
                ANAXA is an AI-powered B2B lead intelligence platform that aggregates publicly available information about Western Australian projects across mining, construction, energy, and infrastructure sectors. The Service provides:
              </p>
              <ul>
                <li>Weekly curated lists of project opportunities with verified contacts</li>
                <li>AI-generated insights on project timing, budget, and key decision-makers</li>
                <li>CRM integration and lead export functionality</li>
                <li>Access to a searchable database of WA projects and contacts</li>
              </ul>
              <p>
                ANAXA sources data from publicly available sources including ASX announcements, government databases, company websites, and industry publications. We do NOT guarantee the accuracy, completeness, or timeliness of any information provided.
              </p>

              <h2>3. Eligibility</h2>
              <p>
                To use ANAXA, you must:
              </p>
              <ul>
                <li>Be at least 18 years of age</li>
                <li>Have the authority to bind your company to these Terms (if using ANAXA on behalf of a business)</li>
                <li>Not be prohibited from using the Service under Australian law</li>
                <li>Provide accurate and complete registration information</li>
              </ul>
              <p>
                ANAXA is intended for B2B sales and business development purposes only. Personal or non-commercial use is prohibited.
              </p>

              <h2>4. Account Registration and Security</h2>
              
              <h3>4.1 Account Creation</h3>
              <p>
                You must create an account to use ANAXA. You agree to:
              </p>
              <ul>
                <li>Provide accurate, current, and complete information during registration</li>
                <li>Maintain and update your information to keep it accurate and current</li>
                <li>Keep your password secure and confidential</li>
                <li>Notify us immediately of any unauthorized access to your account</li>
              </ul>

              <h3>4.2 Account Responsibility</h3>
              <p>
                You are solely responsible for all activity that occurs under your account. ANAXA is not liable for any loss or damage arising from your failure to maintain account security.
              </p>

              <h3>4.3 Account Sharing</h3>
              <p>
                Team and Enterprise plans allow multiple users. Starter and Professional plans are for individual use only. Sharing login credentials across multiple users on single-user plans is prohibited and may result in account suspension.
              </p>

              <h2>5. Subscription Plans and Billing</h2>

              <h3>5.1 Pricing</h3>
              <p>
                ANAXA offers multiple subscription tiers (Starter, Professional, Team, Enterprise). Current pricing is available at anaxa.au/pricing. We reserve the right to change pricing with 30 days' notice to existing subscribers.
              </p>

              <h3>5.2 Free Trial</h3>
              <p>
                New users receive a 14-day free trial with access to up to 10 sample leads. No credit card is required for the trial. After the trial ends, you must subscribe to a paid plan to continue using the Service.
              </p>

              <h3>5.3 Billing Cycle</h3>
              <p>
                Subscriptions are billed monthly or annually (depending on your chosen plan) in advance. Billing occurs on the same day each month/year as your initial subscription date.
              </p>

              <h3>5.4 Payment Method</h3>
              <p>
                You must provide a valid credit card or approved payment method. By providing payment information, you authorize ANAXA to charge your payment method for all fees incurred.
              </p>

              <h3>5.5 Failed Payments</h3>
              <p>
                If a payment fails, we will attempt to re-charge your payment method up to 3 times over 10 days. If payment is not successful, your account will be suspended until payment is received. Suspended accounts lose access to leads and data exports.
              </p>

              <h3>5.6 Refund Policy</h3>
              <p>
                <strong>No refunds:</strong> All subscription fees are non-refundable. If you cancel mid-billing cycle, you retain access until the end of your paid period, but no prorated refunds are issued.
              </p>
              <p>
                <strong>Exception:</strong> If you experience a material service outage lasting more than 48 consecutive hours, you may request a prorated credit for the downtime.
              </p>

              <h3>5.7 Cancellation</h3>
              <p>
                You may cancel your subscription at any time from your account settings. Cancellation takes effect at the end of your current billing cycle. You will not be charged for subsequent periods.
              </p>

              <h2>6. Acceptable Use Policy</h2>
              <p>
                You agree to use ANAXA only for lawful B2B sales and business development purposes. You agree NOT to:
              </p>
              <ul>
                <li><strong>Scrape or automate:</strong> Use bots, scrapers, or automated tools to extract data from ANAXA (except via official API access for Enterprise plans)</li>
                <li><strong>Resell data:</strong> Redistribute, resell, or sublicense ANAXA leads or data to third parties</li>
                <li><strong>Spam or harass:</strong> Use ANAXA contacts for unsolicited spam, harassment, or illegal marketing practices</li>
                <li><strong>Reverse engineer:</strong> Attempt to reverse engineer, decompile, or extract the source code of ANAXA's AI models or platform</li>
                <li><strong>Violate privacy laws:</strong> Use ANAXA data in violation of the Australian Privacy Act, Spam Act 2003, or other applicable laws</li>
                <li><strong>Impersonate or deceive:</strong> Misrepresent your identity or affiliation when contacting leads</li>
                <li><strong>Overload systems:</strong> Perform actions that impose an unreasonable load on our infrastructure</li>
              </ul>
              <p>
                Violation of this Acceptable Use Policy may result in immediate account suspension or termination without refund.
              </p>

              <h2>7. Intellectual Property Rights</h2>

              <h3>7.1 ANAXA's IP</h3>
              <p>
                ANAXA and all content, features, and functionality (including but not limited to software, AI models, algorithms, text, graphics, logos, and trademarks) are owned by ANAXA and protected by Australian and international copyright, trademark, and intellectual property laws.
              </p>

              <h3>7.2 Limited License</h3>
              <p>
                Subject to these Terms, ANAXA grants you a limited, non-exclusive, non-transferable, revocable license to access and use the Service for your internal business purposes only. This license does not include the right to:
              </p>
              <ul>
                <li>Copy, modify, or create derivative works of the Service</li>
                <li>Distribute, sell, or sublicense access to the Service</li>
                <li>Use the Service to build a competing product or service</li>
              </ul>

              <h3>7.3 User Data</h3>
              <p>
                You retain ownership of any data you upload to ANAXA (e.g., CRM integration data, notes, tags). By using the Service, you grant ANAXA a license to use this data solely to provide and improve the Service.
              </p>

              <h2>8. Data Accuracy and Disclaimers</h2>

              <h3>8.1 No Guarantee of Accuracy</h3>
              <p>
                ANAXA aggregates data from publicly available sources. While we use AI to verify and enrich this data, we do NOT guarantee the accuracy, completeness, reliability, or timeliness of any information provided. Project details, contact information, budgets, and timelines may be outdated or incorrect.
              </p>

              <h3>8.2 User Verification Responsibility</h3>
              <p>
                You are solely responsible for verifying all lead information before acting on it. ANAXA is not liable for any losses resulting from inaccurate or outdated data.
              </p>

              <h3>8.3 Lead Quality Score</h3>
              <p>
                ANAXA provides a "lead quality score" as a guide only. This score is generated by AI and should not be relied upon as a guarantee of lead viability.
              </p>

              <h3>8.4 Third-Party Sources</h3>
              <p>
                ANAXA includes links to third-party sources (ASX announcements, company websites, news articles). We are not responsible for the content, accuracy, or availability of these external sites.
              </p>

              <h2>9. Limitation of Liability</h2>
              <p>
                <strong>TO THE MAXIMUM EXTENT PERMITTED BY AUSTRALIAN LAW:</strong>
              </p>
              <p>
                ANAXA AND ITS DIRECTORS, EMPLOYEES, AND AFFILIATES SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING BUT NOT LIMITED TO:
              </p>
              <ul>
                <li>Loss of profits, revenue, or business opportunities</li>
                <li>Loss of data or goodwill</li>
                <li>Costs of procurement of substitute services</li>
                <li>Damages arising from reliance on inaccurate lead information</li>
              </ul>
              <p>
                OUR TOTAL LIABILITY TO YOU FOR ANY CLAIMS ARISING OUT OF OR RELATED TO THESE TERMS OR THE SERVICE SHALL NOT EXCEED THE AMOUNT YOU PAID TO ANAXA IN THE 12 MONTHS PRECEDING THE CLAIM.
              </p>
              <p>
                <strong>Note:</strong> Nothing in these Terms excludes or limits liability for fraud, gross negligence, or liability that cannot be excluded under Australian Consumer Law.
              </p>

              <h2>10. Warranties and Disclaimers</h2>
              <p>
                THE SERVICE IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO:
              </p>
              <ul>
                <li>Warranties of merchantability, fitness for a particular purpose, or non-infringement</li>
                <li>Warranties that the Service will be uninterrupted, error-free, or secure</li>
                <li>Warranties regarding the accuracy, reliability, or completeness of lead data</li>
              </ul>
              <p>
                ANAXA does not warrant that the Service will meet your specific business requirements or that defects will be corrected.
              </p>

              <h2>11. Indemnification</h2>
              <p>
                You agree to indemnify, defend, and hold harmless ANAXA and its directors, employees, and affiliates from any claims, liabilities, damages, losses, or expenses (including legal fees) arising out of or related to:
              </p>
              <ul>
                <li>Your use or misuse of the Service</li>
                <li>Your violation of these Terms</li>
                <li>Your violation of any third-party rights (including privacy or intellectual property rights)</li>
                <li>Your use of ANAXA data in violation of applicable laws (e.g., Spam Act 2003)</li>
              </ul>

              <h2>12. Privacy and Data Protection</h2>
              <p>
                Your use of ANAXA is subject to our Privacy Policy, which explains how we collect, use, and protect your personal information in compliance with the Australian Privacy Act 1988. By using the Service, you consent to our data practices as described in the Privacy Policy.
              </p>

              <h2>13. Modifications to the Service</h2>
              <p>
                ANAXA reserves the right to modify, suspend, or discontinue the Service (or any part thereof) at any time with or without notice. We are not liable to you or any third party for any modification, suspension, or discontinuation of the Service.
              </p>

              <h2>14. Termination</h2>

              <h3>14.1 Termination by You</h3>
              <p>
                You may terminate your account at any time by canceling your subscription from account settings. Termination takes effect at the end of your billing cycle.
              </p>

              <h3>14.2 Termination by ANAXA</h3>
              <p>
                We may suspend or terminate your account immediately, without prior notice or liability, if:
              </p>
              <ul>
                <li>You violate these Terms or the Acceptable Use Policy</li>
                <li>Your payment method fails repeatedly</li>
                <li>We suspect fraudulent, abusive, or illegal activity</li>
                <li>We are required to do so by law or court order</li>
              </ul>

              <h3>14.3 Effect of Termination</h3>
              <p>
                Upon termination:
              </p>
              <ul>
                <li>Your access to the Service will be immediately revoked</li>
                <li>You will lose access to all leads, data, and account information</li>
                <li>You must cease all use of ANAXA data and materials</li>
                <li>Sections of these Terms that by their nature should survive (e.g., Limitation of Liability, Indemnification) will remain in effect</li>
              </ul>

              <h2>15. Governing Law and Dispute Resolution</h2>

              <h3>15.1 Governing Law</h3>
              <p>
                These Terms are governed by the laws of Western Australia and the Commonwealth of Australia. You agree to submit to the exclusive jurisdiction of the courts of Western Australia for any disputes arising out of or related to these Terms.
              </p>

              <h3>15.2 Dispute Resolution</h3>
              <p>
                Before initiating legal proceedings, you agree to attempt to resolve any dispute informally by contacting info@anaxa.au. We will attempt to resolve the dispute in good faith within 30 days.
              </p>

              <h3>15.3 Class Action Waiver</h3>
              <p>
                You agree to bring claims against ANAXA only in your individual capacity, and not as a plaintiff or class member in any class or representative action.
              </p>

              <h2>16. Changes to These Terms</h2>
              <p>
                We may update these Terms from time to time. If we make material changes, we will notify you via email or a prominent notice on the platform at least 30 days before the changes take effect.
              </p>
              <p>
                Your continued use of ANAXA after the effective date of updated Terms constitutes your acceptance of the changes. If you do not agree to the updated Terms, you must cancel your subscription before the effective date.
              </p>

              <h2>17. Severability</h2>
              <p>
                If any provision of these Terms is found to be invalid, illegal, or unenforceable by a court of competent jurisdiction, the remaining provisions will continue in full force and effect.
              </p>

              <h2>18. Entire Agreement</h2>
              <p>
                These Terms, together with our Privacy Policy, constitute the entire agreement between you and ANAXA regarding the Service and supersede all prior agreements, understandings, or representations.
              </p>

              <h2>19. No Waiver</h2>
              <p>
                Our failure to enforce any right or provision of these Terms will not be deemed a waiver of such right or provision.
              </p>

              <h2>20. Assignment</h2>
              <p>
                You may not assign or transfer these Terms or your account without our prior written consent. ANAXA may assign these Terms to any successor or affiliate without restriction.
              </p>

              <h2>21. Contact Information</h2>
              <p>
                If you have questions about these Terms, please contact us:
              </p>
              <p>
                <strong>Email:</strong> info@anaxa.au<br />
                <strong>Website:</strong> anaxa.au<br />
                <strong>Response Time:</strong> We aim to respond within 4 business hours
              </p>

              <hr className="my-8" />

              <p className="text-sm text-muted-foreground">
                <strong>Document Version:</strong> 1.0<br />
                <strong>Last Updated:</strong> {currentDate}<br />
                <strong>Effective Date:</strong> {currentDate}
              </p>

              <p className="text-xs text-muted-foreground mt-4">
                By creating an account or using ANAXA, you acknowledge that you have read, understood, and agree to be bound by these Terms of Service.
              </p>

            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
