import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Radar, 
  Target, 
  Users, 
  FileText, 
  RefreshCw, 
  Mail,
  CheckCircle2,
  XCircle,
  MinusCircle,
  ArrowRight,
  Zap,
  Clock,
  TrendingUp
} from 'lucide-react';
import { Link } from 'wouter';

const features = [
  {
    icon: Radar,
    title: 'Market Monitoring',
    description: 'Track 1000+ sources 24/7 including ASX announcements, DMIRS approvals, tender boards, LinkedIn job postings, and EPA submissions. Never miss a signal.',
    benefits: ['Real-time alerts', 'Comprehensive coverage', 'WA-focused'],
  },
  {
    icon: Target,
    title: 'AI Scoring',
    description: '92% accuracy rating system evaluates every opportunity based on timing, budget, geographic fit, and procurement stage. Focus on what matters.',
    benefits: ['Predictive scoring', 'Priority ranking', 'Time-saving'],
  },
  {
    icon: Users,
    title: 'Contact Intelligence',
    description: 'Verified decision-maker details with email addresses, LinkedIn profiles, and org charts. Reach the right person, first time.',
    benefits: ['Verified contacts', 'Direct access', 'Up-to-date info'],
  },
  {
    icon: FileText,
    title: 'Ready-to-Send Outreach',
    description: 'AI-generated personalized email templates tailored to each opportunity. Reference specific projects, timing, and pain points.',
    benefits: ['Personalized templates', 'Context-aware', 'High response rates'],
  },
  {
    icon: RefreshCw,
    title: 'CRM Integration',
    description: 'Native integration with Salesforce, HubSpot, and Pipedrive. Push leads directly to your CRM with one click—no manual data entry.',
    benefits: ['One-click sync', 'Bi-directional', 'No duplicate data'],
  },
  {
    icon: Mail,
    title: 'Weekly Digest',
    description: 'Every Monday morning, get a curated list of hot opportunities delivered to your inbox. Start your week with qualified leads.',
    benefits: ['Weekly delivery', 'Curated list', 'Email + dashboard'],
  },
];

const workflow = [
  {
    step: 1,
    title: 'Signal Detection',
    description: 'ANAXA monitors 1000+ sources including ASX, DMIRS, tender boards, and LinkedIn. When a WA project hits a trigger event (FID approval, DMIRS approval, procurement job posting), it is captured within minutes.',
    icon: Radar,
  },
  {
    step: 2,
    title: 'AI Analysis',
    description: 'Our algorithm scores each opportunity on timing (procurement window), budget (project value), geographic fit (WA-based), and relationship fit (existing customer overlap). Only high-scoring leads make it to your dashboard.',
    icon: Target,
  },
  {
    step: 3,
    title: 'Contact Research',
    description: 'For every qualified lead, ANAXA identifies the procurement manager or project lead, verifies their email and LinkedIn, and maps the org chart. You get direct access to decision-makers.',
    icon: Users,
  },
  {
    step: 4,
    title: 'Outreach Generation',
    description: 'AI generates a personalized email template referencing the specific project, timing, and your value proposition. Edit if needed, or send as-is. Most reps send within 2 minutes of seeing a lead.',
    icon: FileText,
  },
];

const comparison = [
  {
    feature: 'Coverage',
    anaxa: 'Comprehensive',
    manual: 'Partial',
    database: 'Generic',
    anaxaIcon: CheckCircle2,
    manualIcon: MinusCircle,
    databaseIcon: MinusCircle,
  },
  {
    feature: 'WA Mining Focus',
    anaxa: 'Yes',
    manual: 'Yes',
    database: 'No',
    anaxaIcon: CheckCircle2,
    manualIcon: CheckCircle2,
    databaseIcon: XCircle,
  },
  {
    feature: 'Real-Time Alerts',
    anaxa: 'Yes',
    manual: 'No',
    database: 'No',
    anaxaIcon: CheckCircle2,
    manualIcon: XCircle,
    databaseIcon: XCircle,
  },
  {
    feature: 'AI Scoring',
    anaxa: 'Yes',
    manual: 'No',
    database: 'No',
    anaxaIcon: CheckCircle2,
    manualIcon: XCircle,
    databaseIcon: XCircle,
  },
  {
    feature: 'Verified Contacts',
    anaxa: 'Yes',
    manual: 'Sometimes',
    database: 'Outdated',
    anaxaIcon: CheckCircle2,
    manualIcon: MinusCircle,
    databaseIcon: XCircle,
  },
  {
    feature: 'Outreach Templates',
    anaxa: 'AI-Generated',
    manual: 'Manual',
    database: 'None',
    anaxaIcon: CheckCircle2,
    manualIcon: XCircle,
    databaseIcon: XCircle,
  },
  {
    feature: 'CRM Integration',
    anaxa: 'Native',
    manual: 'Manual Entry',
    database: 'CSV Export',
    anaxaIcon: CheckCircle2,
    manualIcon: XCircle,
    databaseIcon: MinusCircle,
  },
  {
    feature: 'Time Investment',
    anaxa: '2 min/lead',
    manual: '2 hours/lead',
    database: '30 min/lead',
    anaxaIcon: CheckCircle2,
    manualIcon: XCircle,
    databaseIcon: MinusCircle,
  },
  {
    feature: 'Monthly Cost',
    anaxa: '$79-799',
    manual: '$0 (time cost)',
    database: '$500-2000',
    anaxaIcon: CheckCircle2,
    manualIcon: MinusCircle,
    databaseIcon: XCircle,
  },
];

export default function Product() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center">
              <Badge className="mb-4">AI-Powered Lead Intelligence</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Stop Researching. Start Selling.
              </h1>
              <p className="text-xl text-muted-foreground mb-8">
                ANAXA delivers AI-powered lead intelligence for WA project-driven sales teams across mining, construction, energy, and infrastructure. 
                Get hot opportunities with contacts, context, and ready-to-send outreach—every Monday morning.
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <Button asChild size="lg">
                  <Link href="/interactive-demo.html">
                    See How It Works
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/pricing.html">View Pricing</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Core Features */}
        <section className="py-20">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Everything You Need to Win More Deals
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                ANAXA combines market monitoring, AI scoring, contact intelligence, and outreach automation 
                into one platform built specifically for WA project-driven sales across all sectors.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {features.map((feature, idx) => (
                <Card key={idx} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                      <feature.icon className="h-6 w-6 text-accent" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                    <CardDescription className="text-base">
                      {feature.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {feature.benefits.map((benefit, bidx) => (
                        <li key={bidx} className="flex items-center gap-2 text-sm">
                          <CheckCircle2 className="h-4 w-4 text-accent flex-shrink-0" />
                          <span>{benefit}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works - Detailed */}
        <section className="py-20 bg-muted/30">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                From Market Signal to First Call in 3 Steps
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                ANAXA automates the entire lead generation workflow—from discovering opportunities 
                to generating personalized outreach. Here's how it works:
              </p>
            </div>

            <div className="max-w-5xl mx-auto space-y-12">
              {workflow.map((item, idx) => (
                <div key={idx} className="flex gap-6 items-start">
                  <div className="flex-shrink-0">
                    <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl">
                      {item.step}
                    </div>
                  </div>
                  <Card className="flex-1">
                    <CardHeader>
                      <div className="flex items-center gap-3 mb-2">
                        <item.icon className="h-6 w-6 text-accent" />
                        <CardTitle className="text-2xl">{item.title}</CardTitle>
                      </div>
                      <CardDescription className="text-base leading-relaxed">
                        {item.description}
                      </CardDescription>
                    </CardHeader>
                  </Card>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <p className="text-lg font-semibold mb-4">
                This entire process takes <span className="text-accent">2 minutes</span> with ANAXA. 
                Manual research takes <span className="text-destructive">2 hours</span>.
              </p>
              <Button asChild size="lg">
                <Link href="/interactive-demo.html">
                  Try Interactive Demo
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Comparison Table */}
        <section className="py-20">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                ANAXA vs Manual Research vs Lead Databases
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                See how ANAXA compares to traditional approaches for finding WA project opportunities.
              </p>
            </div>

            <div className="max-w-5xl mx-auto overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="border-b-2 border-border">
                    <th className="text-left p-4 font-semibold">Feature</th>
                    <th className="text-center p-4 font-semibold bg-accent/10">ANAXA</th>
                    <th className="text-center p-4 font-semibold">Manual Research</th>
                    <th className="text-center p-4 font-semibold">Lead Databases</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row, idx) => (
                    <tr key={idx} className="border-b border-border hover:bg-muted/50">
                      <td className="p-4 font-medium">{row.feature}</td>
                      <td className="p-4 text-center bg-accent/5">
                        <div className="flex items-center justify-center gap-2">
                          <row.anaxaIcon className="h-5 w-5 text-accent" />
                          <span className="font-medium">{row.anaxa}</span>
                        </div>
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <row.manualIcon className="h-5 w-5 text-muted-foreground" />
                          <span>{row.manual}</span>
                        </div>
                      </td>
                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <row.databaseIcon className="h-5 w-5 text-muted-foreground" />
                          <span>{row.database}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* Key Benefits */}
        <section className="py-20 bg-muted/30">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Why Sales Teams Choose ANAXA
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              <Card>
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <Clock className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle>Save 12 Hours/Week</CardTitle>
                  <CardDescription className="text-base">
                    Stop manually checking ASX announcements, tender boards, and LinkedIn. 
                    ANAXA does it for you 24/7.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <TrendingUp className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle>40% More Conversations</CardTitle>
                  <CardDescription className="text-base">
                    Engage at the right time with the right context. Our customers see 
                    40% more qualified conversations.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <Zap className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle>3.2x ROI in 6 Months</CardTitle>
                  <CardDescription className="text-base">
                    From first lead to closed deal, ANAXA customers see 3.2x return on 
                    investment within six months.
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Ready to Stop Researching and Start Selling?
              </h2>
              <p className="text-lg text-muted-foreground mb-8">
                Join WA sales teams who are closing more deals with AI-powered lead intelligence. 
                Start your free 2-week trial—no credit card required.
              </p>
              <div className="flex gap-4 justify-center flex-wrap">
                <Button asChild size="lg">
                  <Link href="/pricing.html">
                    Start Free Trial
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link href="/demo.html">Book a Demo</Link>
                </Button>
              </div>
              <p className="text-sm text-muted-foreground mt-4">
                ✓ No credit card required  ✓ 10 free leads/month  ✓ Cancel anytime
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
