import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Mail } from 'lucide-react';
import { Link } from 'wouter';

const faqCategories = [
  {
    category: "Data & Accuracy",
    questions: [
      {
        q: "How do you make sure the data isn't just AI inventing things?",
        a: "We never create project data without a verifiable source. Every lead includes a direct link to the original announcement—an ASX release, DMIRS approval, tender notice, or news article. You can click through and verify it yourself. Our AI searches and verifies real sources; it never invents or hallucinates projects. If there's no source, it doesn't go in the feed. We'd rather have fewer leads than fake data."
      },
      {
        q: "Where exactly does your data come from?",
        a: "We monitor specific, named sources: ASX company announcements, DMIRS (WA Department of Mines) project approvals, Australian Financial Review, Business News WA, Tenders WA, AusTender (federal government), company newsrooms (Rio Tinto, BHP, Woodside, etc.), LinkedIn job postings, and industry publications like Australian Mining. We don't scrape generic web pages or use purchased contact lists. Every source is traceable and verifiable."
      },
      {
        q: "How often is the data updated?",
        a: "Daily. Our AI monitors sources 24/7, and new leads are added to your feed every morning by 6am AWST. Contact details are refreshed weekly. Projects older than 6 months are automatically archived unless there's recent activity (contract award, construction start, etc.). You're always working with current opportunities, not stale data from last year."
      },
      {
        q: "Will you put my customer data into your AI models?",
        a: "Absolutely not. Your CRM data is never used to train public AI models or shared with other clients. If you connect your CRM (Team plan only), it's used solely to personalize your feed—for example, excluding companies you're already working with or prioritizing industries you focus on. Your customer data stays yours. We don't sell it, share it, or feed it into ChatGPT."
      },
      {
        q: "What if a project is wrong or out of date?",
        a: "Flag it in the platform or reply to the weekly email. We review every flag within 24 hours. If it's wrong, we delete it immediately and adjust our extraction rules to prevent similar errors. If it's a contact issue, we replace it with a verified alternative. We'd rather delete a lead than leave bad data live. Your feedback makes the system better for everyone."
      },
      {
        q: "How do you source your lead data?",
        a: "ANAXA monitors 1000+ public sources including ASX announcements, DMIRS (Department of Mines, Industry Regulation and Safety) approvals, tender boards, company websites, LinkedIn job postings, industry publications, and government databases. We only use publicly available information—no web scraping of private databases or purchased contact lists. Our AI cross-references multiple sources to verify accuracy before delivering a lead to you."
      },
      {
        q: "How accurate are the leads and contact details?",
        a: "We maintain a 92% accuracy rate on contact information through multi-source verification. Each lead goes through our AI scoring algorithm that evaluates data freshness, source credibility, and cross-reference validation. If we can't verify a contact with high confidence, we flag it as 'unverified' so you can decide whether to pursue it. We also provide the source of each data point so you can assess credibility yourself."
      },
      {
        q: "How often is your data updated?",
        a: "Our AI monitors sources 24/7 in real-time. New opportunities are identified within hours of public announcement and delivered to your inbox every Monday morning. Contact information is refreshed weekly, and we automatically flag stale leads (older than 90 days) so you're not wasting time on outdated opportunities."
      },
      {
        q: "What if a lead turns out to be incorrect?",
        a: "You can report incorrect leads directly in the platform (or reply to the weekly email). We investigate within 24 hours, update our database, and credit your account if the lead was materially inaccurate. Your feedback helps train our AI to improve accuracy for everyone. We also provide a 'lead quality score' so you can prioritize the most reliable opportunities first."
      },
      {
        q: "Do you cover opportunities outside WA mining and oil & gas?",
        a: "Currently, ANAXA is laser-focused on Western Australia's mining and oil & gas sectors—that's our expertise and where our data is strongest. If you need coverage in other industries or regions, contact us at hello@anaxa.com.au. We're exploring expansion based on customer demand."
      }
    ]
  },
  {
    category: "Privacy & Compliance",
    questions: [
      {
        q: "Is ANAXA GDPR and Australian Privacy Act compliant?",
        a: "Yes. ANAXA only uses publicly available business information—we don't scrape private databases or purchase contact lists from third parties. All data we collect is already in the public domain (ASX announcements, DMIRS records, LinkedIn profiles, company websites). We comply with GDPR Article 6(1)(f) (legitimate interest for B2B prospecting) and the Australian Privacy Act 1988. We also honor opt-out requests within 48 hours."
      },
      {
        q: "How do you handle personal data?",
        a: "We collect only business-relevant contact information (name, job title, work email, company, LinkedIn profile) that is publicly available. We do NOT collect personal phone numbers, home addresses, or any sensitive personal data. All data is encrypted in transit (TLS 1.3) and at rest (AES-256). We never sell, share, or rent your data to third parties. You own your leads—we're just the intelligence provider."
      },
      {
        q: "Can contacts opt out or remove themselves from ANAXA?",
        a: "Absolutely. Any contact can email optout@anaxa.com.au with their name, company, and role, and we'll remove them from our database within 48 hours. We also respect LinkedIn's 'Do Not Contact' preferences and exclude anyone who has explicitly opted out of B2B prospecting. Respecting privacy builds trust—we take this seriously."
      },
      {
        q: "Do you share my company's data with competitors?",
        a: "Never. Your account data, search history, and CRM integration details are completely private. We don't share which companies are using ANAXA or what leads you're pursuing. The only data we aggregate (anonymously) is lead quality feedback to improve our AI—and that's opt-in only."
      }
    ]
  },
  {
    category: "CRM Integration",
    questions: [
      {
        q: "Which CRMs do you integrate with?",
        a: "Our Team and Enterprise plans integrate with Salesforce, HubSpot, Pipedrive, Zoho CRM, and Microsoft Dynamics 365. We use native APIs (not Zapier) for reliable, real-time syncing. If you use a different CRM, you can export leads as CSV and import manually, or contact us about custom integration—we've built connectors for niche CRMs before."
      },
      {
        q: "How does the CRM integration work?",
        a: "Once connected, ANAXA automatically creates new lead records in your CRM every Monday morning (or on your preferred schedule). Each lead includes company name, contact details, opportunity description, AI score, budget estimate, timeline, and source links. You can map ANAXA fields to your CRM's custom fields during setup. Leads are tagged with 'ANAXA' so you can track conversion rates and ROI."
      },
      {
        q: "Can I export leads manually if I don't have CRM integration?",
        a: "Yes! All plans (including Starter and Professional) let you export leads as CSV, Excel, or JSON. You can also copy individual leads directly from the platform and paste into your email client or spreadsheet. The export includes all data fields—contact info, company details, opportunity context, AI score, and source links."
      },
      {
        q: "Do you support custom fields or lead scoring rules?",
        a: "On Team and Enterprise plans, yes. You can map ANAXA's AI score to your CRM's lead scoring system, add custom tags based on industry/location/budget, and set up automation rules (e.g., 'auto-assign leads >90 score to senior reps'). Professional and Starter plans use our standard AI scoring, but you can manually adjust priorities in your own CRM after export."
      },
      {
        q: "What happens if the CRM integration breaks?",
        a: "We monitor integration health 24/7 and alert you immediately if syncing fails. Leads are queued (not lost) and pushed to your CRM once the connection is restored. You'll also receive leads via email as a backup. Our support team investigates integration issues within 4 hours for Team plans and 1 hour for Enterprise plans."
      }
    ]
  },
  {
    category: "Pricing & Plans",
    questions: [
      {
        q: "Can I cancel anytime?",
        a: "Yes, absolutely. All plans are month-to-month with no lock-in contracts. Cancel anytime from your account settings—no need to email or call us. You'll retain access until the end of your billing period, and we won't charge you again. If you cancel during your 2-week free trial (Starter) or 14-day trial (Professional/Team), you won't be charged at all."
      },
      {
        q: "What happens after my free trial ends?",
        a: "Starter plan: After your 2-week free trial, you'll be charged $9.99/month automatically. Professional/Team plans: After your 14-day trial, you'll be charged $79 or $799/month. You'll receive an email reminder 3 days before the trial ends. If you don't want to continue, just cancel before the trial expires—no charge, no questions asked."
      },
      {
        q: "Do unused leads roll over to the next month?",
        a: "No, lead limits reset monthly. Starter gets 10 leads/month, Professional gets 200 leads/month, and Team gets unlimited leads. If you don't use all your leads in a given month, they don't carry over. However, you can upgrade mid-month if you need more leads—we'll prorate the difference and give you immediate access to the higher tier's limits."
      },
      {
        q: "What's the difference between Team and Enterprise plans?",
        a: "Team plan ($799/month) supports up to 5 sales reps with unlimited leads, CRM integration, and team analytics. Enterprise plan (custom pricing) is for 6+ sales reps and includes everything in Team plus white-label options, dedicated account manager, custom data sources, API access, and SLA guarantees. Contact sales@anaxa.com.au for Enterprise pricing."
      },
      {
        q: "Do you offer discounts for annual subscriptions?",
        a: "Yes! Pay annually and save 15% on Professional and Team plans. That's $805/year (vs $948) for Professional, and $8,160/year (vs $9,588) for Team. Annual plans also get priority support and early access to new features. Contact us at hello@anaxa.com.au to set up annual billing."
      }
    ]
  },
  {
    category: "Getting Started",
    questions: [
      {
        q: "How quickly can I start receiving leads?",
        a: "Immediately after signup! You'll receive your first batch of leads within 24 hours (we deliver every Monday, but new signups get an initial batch right away). Setup takes less than 5 minutes—just create an account, choose your plan, and optionally connect your CRM. No onboarding calls required, though we're happy to help if you need it."
      },
      {
        q: "Do I need technical skills to use ANAXA?",
        a: "Not at all. ANAXA is designed for salespeople, not developers. Leads arrive via email every Monday with all the context you need—company, contact, opportunity, and a ready-to-send outreach template. If you want CRM integration, it's a simple OAuth connection (like connecting your Google account). If you get stuck, our support team responds within 4 hours."
      },
      {
        q: "Can I customize which types of opportunities I receive?",
        a: "Yes! During signup (or anytime in settings), you can filter by industry sub-sector (iron ore, lithium, LNG, offshore oil, etc.), project size (budget range), geography (Pilbara, Perth metro, Karratha, etc.), and opportunity type (expansions, new projects, maintenance contracts). The more specific you are, the more relevant your leads will be."
      },
      {
        q: "What if I need help or have questions?",
        a: "Email us at support@anaxa.com.au—we respond within 4 hours on weekdays (1 hour for Team/Enterprise plans). You can also book a free 15-minute onboarding call if you want a walkthrough. We're two Perth locals who built this tool—we're here to help you succeed, not hide behind a ticketing system."
      }
    ]
  }
];

export default function FAQ() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="py-16 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <Badge className="mb-4">FAQ</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Frequently Asked Questions
              </h1>
              <p className="text-xl text-muted-foreground">
                Everything you need to know about ANAXA, data accuracy, privacy, CRM integration, and pricing.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ Content */}
        <section className="py-16">
          <div className="container">
            <div className="max-w-4xl mx-auto space-y-12">
              {faqCategories.map((category, categoryIndex) => (
                <div key={categoryIndex}>
                  <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
                    <span className="h-8 w-1 bg-accent rounded-full"></span>
                    {category.category}
                  </h2>
                  
                  <Accordion type="single" collapsible className="space-y-4">
                    {category.questions.map((item, questionIndex) => (
                      <AccordionItem
                        key={questionIndex}
                        value={`${categoryIndex}-${questionIndex}`}
                        className="border rounded-lg px-6 bg-card"
                      >
                        <AccordionTrigger className="text-left font-semibold hover:no-underline py-4">
                          {item.q}
                        </AccordionTrigger>
                        <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
                          {item.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-16 bg-muted/30">
          <div className="container">
            <div className="max-w-3xl mx-auto">
              <Card className="border-2 border-accent/20 bg-accent/5">
                <CardContent className="pt-8 pb-8 text-center">
                  <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                    <Mail className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">
                    Still Have Questions?
                  </h3>
                  <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
                    We're two Perth locals who built this tool for ourselves—we're here to help. 
                    Email us directly and we'll respond within 4 hours on weekdays.
                  </p>
                  <div className="flex items-center justify-center gap-4 flex-wrap">
                    <Button size="lg" asChild>
                      <a href="mailto:support@anaxa.com.au">
                        Email Support
                      </a>
                    </Button>
                    <Button size="lg" variant="outline" asChild>
                      <Link href="/demo">
                        Book a Demo Call
                      </Link>
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4">
                    support@anaxa.com.au • Response time: 4 hours (weekdays)
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
