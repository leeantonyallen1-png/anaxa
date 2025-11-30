import Footer from '@/components/Footer';
import Header from '@/components/Header';
import SEO from '@/components/SEO';
import LeadCard from '@/components/LeadCard';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { sampleLeads } from '@/data/sampleLeads';
import { ArrowRight, BarChart3, Brain, Check, Clock, Database, Filter, Lightbulb, Mail, Target, TrendingUp, Zap } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'wouter';


export default function Home() {
  const [roiInputs, setRoiInputs] = useState({
    reps: 3,
    salary: 100000,
    hoursPerWeek: 12,
  });

  const calculateROI = () => {
    const hourlyRate = roiInputs.salary / 2080; // 52 weeks * 40 hours
    const weeklyTimeSaved = roiInputs.hoursPerWeek;
    const annualTimeSaved = weeklyTimeSaved * 52;
    const annualCostSavings = annualTimeSaved * hourlyRate * roiInputs.reps;
    const annualSubscriptionCost = 799 * 12; // Professional tier
    const netROI = annualCostSavings - annualSubscriptionCost;
    const roiMultiple = annualCostSavings / annualSubscriptionCost;

    return {
      timeSaved: Math.round(annualTimeSaved),
      costSavings: Math.round(annualCostSavings),
      netROI: Math.round(netROI),
      roiMultiple: roiMultiple.toFixed(1),
    };
  };

  const roi = calculateROI();

  return (
    <div className="min-h-screen flex flex-col">
      <SEO />
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 py-24 md:py-28">
          <div className="container">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="space-y-8">
                <div>
                  <Badge className="mb-4" variant="secondary">
                    Verified Project Intelligence
                  </Badge>
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                    Know which projects need you—
                    <br />
                    <span className="text-primary">before your competitors do.</span>
                  </h1>
                  <p className="text-lg md:text-xl text-muted-foreground max-w-2xl">
                    Fresh WA projects across mining, construction, energy, and infrastructure—with contractors and key contacts mapped for your sales team. Verified project intelligence, refreshed daily. AI does the heavy lifting—you just work the right leads.
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4">
                  <Button size="lg" className="w-full sm:w-auto" asChild>
                    <Link href="#live-leads">
                      View Sample Leads
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
                    <Link href="/demo.html">
                      Book a 15-min Walkthrough
                    </Link>
                  </Button>
                </div>

                <div className="flex flex-wrap gap-6 pt-4">
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="h-5 w-5 text-accent" />
                    <span>Verified contacts & timelines</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="h-5 w-5 text-accent" />
                    <span>Refreshed daily</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Check className="h-5 w-5 text-accent" />
                    <span>2-week free trial</span>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="relative rounded-xl border bg-card shadow-lg p-4">
                  <LeadCard lead={sampleLeads[0]} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Section - Why You Can Trust This Data */}
        <section className="py-24 border-b">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Why You Can Trust This Data
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                AI helps us search faster—but every project is real, sourced, and verifiable.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              <Card className="border-2">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                    <Check className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="text-lg">Real sources, not guesses</CardTitle>
                  <CardDescription className="text-base">
                    Every project comes from a real news article, ASX announcement, or tender. Each lead links back to the original source so you can verify it yourself.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                    <Clock className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="text-lg">Current, not stale</CardTitle>
                  <CardDescription className="text-base">
                    We focus on projects announced in the last 6 months with clear activity—awarded contracts, early works, expansions. No ancient leads.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                    <Brain className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="text-lg">No hallucinated projects</CardTitle>
                  <CardDescription className="text-base">
                    ANAXA never invents projects. AI searches and verifies—it doesn't make things up. If there's no source, it doesn't go in the feed.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-2">
                <CardHeader>
                  <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                    <Target className="h-6 w-6 text-accent" />
                  </div>
                  <CardTitle className="text-lg">Built for mining, construction & energy</CardTitle>
                  <CardDescription className="text-base">
                    We're specialized in industrial, project-driven markets—not generic B2B lists. Deep expertise in WA procurement cycles.
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>

            {/* Trust Badges */}
            <div className="bg-muted/30 rounded-xl p-8">
              <div className="grid md:grid-cols-3 gap-8 items-center">
                <div>
                  <h3 className="font-semibold text-lg mb-3">Data from trusted sources</h3>
                  <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                    <span className="font-medium">ASX</span>
                    <span>•</span>
                    <span className="font-medium">DMIRS</span>
                    <span>•</span>
                    <span className="font-medium">AFR</span>
                    <span>•</span>
                    <span className="font-medium">Business News WA</span>
                    <span>•</span>
                    <span className="font-medium">Tenders WA</span>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-3">Built in Australia</h3>
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-sm">
                      🦘 Perth, WA
                    </Badge>
                    <span className="text-sm text-muted-foreground">for Australian projects</span>
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-lg mb-3">Security & Privacy</h3>
                  <div className="flex flex-wrap gap-3 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Check className="h-4 w-4 text-accent" />
                      <span>Encrypted</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Check className="h-4 w-4 text-accent" />
                      <span>No data resale</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Check className="h-4 w-4 text-accent" />
                      <span>GDPR compliant</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t text-center">
                <p className="text-sm text-muted-foreground italic">
                  "AI is how we search, not how we invent. Every lead is backed by a real source."
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Target Audience - Who This Is For */}
        <section className="py-24 bg-background">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Built for sales teams in project-driven industries
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                You're not selling widgets online—you're chasing multi-million dollar projects with long sales cycles. ANAXA is built for your world.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card className="border-l-4 border-l-accent">
                <CardHeader>
                  <CardTitle className="text-lg">Mining & drilling service providers</CardTitle>
                  <CardDescription className="text-base">
                    <span className="font-medium text-foreground">Typical use:</span> Find upcoming projects where drilling, blasting, or site services are needed.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-l-4 border-l-accent">
                <CardHeader>
                  <CardTitle className="text-lg">Oil and gas equipment OEMs</CardTitle>
                  <CardDescription className="text-base">
                    <span className="font-medium text-foreground">Typical use:</span> Find projects requiring compressors, pumps, power systems, or processing plant.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-l-4 border-l-accent">
                <CardHeader>
                  <CardTitle className="text-lg">Industrial rental companies</CardTitle>
                  <CardDescription className="text-base">
                    <span className="font-medium text-foreground">Typical use:</span> Find construction phases where heavy equipment, generators, or temporary facilities are needed.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-l-4 border-l-accent">
                <CardHeader>
                  <CardTitle className="text-lg">Civil & infrastructure contractors</CardTitle>
                  <CardDescription className="text-base">
                    <span className="font-medium text-foreground">Typical use:</span> Find road, rail, port, and utilities projects entering procurement.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-l-4 border-l-accent">
                <CardHeader>
                  <CardTitle className="text-lg">Specialist engineering & service firms</CardTitle>
                  <CardDescription className="text-base">
                    <span className="font-medium text-foreground">Typical use:</span> Find projects needing EPCM, commissioning, or technical consulting.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card className="border-l-4 border-l-accent bg-muted/30">
                <CardHeader>
                  <CardTitle className="text-lg">Your industry not listed?</CardTitle>
                  <CardDescription className="text-base">
                    <span className="font-medium text-foreground">We track all project-driven sectors.</span> If you sell into mining, construction, energy, or infrastructure—ANAXA works for you.
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>

            <div className="mt-8 text-center">
              <p className="text-sm text-muted-foreground italic">
                Not a generic SaaS toy—a sniper rifle pointed at projects and contractors.
              </p>
            </div>
          </div>
        </section>

        {/* Problem Statement */}
        <section className="py-24 bg-muted/30">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Your Sales Team Spends 60% of Their Time Researching, Not Selling
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Manual research is killing your pipeline. ANAXA automates the entire lead intelligence workflow.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
              <Card>
                <CardHeader>
                  <Clock className="h-12 w-12 text-destructive mb-4" />
                  <CardTitle>Manual Research</CardTitle>
                  <CardDescription>
                    Scouring ASX announcements, tender sites, and trade news for hours every week
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <TrendingUp className="h-12 w-12 text-destructive mb-4" />
                  <CardTitle>Missed Opportunities</CardTitle>
                  <CardDescription>
                    Finding out about projects after procurement windows close—when it's too late
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Mail className="h-12 w-12 text-destructive mb-4" />
                  <CardTitle>Generic Outreach</CardTitle>
                  <CardDescription>
                    Cold emails with no context that get ignored by busy procurement managers
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-24">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                From Market Signal to First Call in 3 Steps
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                ANAXA automates your entire lead intelligence workflow
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 relative">
              {/* Step 1 */}
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold">
                  1
                </div>
                <Card className="h-full pt-8">
                  <CardHeader>
                    <Database className="h-12 w-12 text-primary mb-4" />
                    <CardTitle>Connect</CardTitle>
                    <CardDescription className="text-base">
                      ANAXA monitors 15+ data sources including ICN Gateway, AusTender, ASX announcements, Reuters, and trade publications for WA projects across all sectors
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>

              {/* Step 2 */}
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold">
                  2
                </div>
                <Card className="h-full pt-8">
                  <CardHeader>
                    <Brain className="h-12 w-12 text-accent mb-4" />
                    <CardTitle>Discover</CardTitle>
                    <CardDescription className="text-base">
                      AI scores every opportunity (Hot/Warm) based on signal strength, recency, phase fit, and procurement window urgency
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>

              {/* Step 3 */}
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold">
                  3
                </div>
                <Card className="h-full pt-8">
                  <CardHeader>
                    <Zap className="h-12 w-12 text-secondary mb-4" />
                    <CardTitle>Engage</CardTitle>
                    <CardDescription className="text-base">
                      Get pre-written emails, call scripts, and LinkedIn messages with project context—push to your CRM in one tap
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Key Features */}
        <section className="py-24 bg-muted/30">
          <div className="container">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Everything You Need to Win More Deals
              </h2>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <Target className="h-8 w-8 text-primary mb-2" />
                  <CardTitle className="text-lg">Automated Market Intelligence</CardTitle>
                  <CardDescription>
                    Real-time monitoring of project awards, tenders, and capex announcements. Weekly digest of Hot and Warm opportunities.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Brain className="h-8 w-8 text-accent mb-2" />
                  <CardTitle className="text-lg">AI-Powered Lead Scoring</CardTitle>
                  <CardDescription>
                    Intelligent scoring based on signal strength, recency, phase fit, segment fit, and proximity. Prioritized by procurement urgency.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Database className="h-8 w-8 text-primary mb-2" />
                  <CardTitle className="text-lg">Contact Intelligence</CardTitle>
                  <CardDescription>
                    Decision-makers identified with verified emails and phone numbers. Role-based engagement strategies included.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Mail className="h-8 w-8 text-secondary mb-2" />
                  <CardTitle className="text-lg">One-Tap Outreach</CardTitle>
                  <CardDescription>
                    Pre-written email templates with project-specific context. Call scripts with timing and talking points ready to use.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Zap className="h-8 w-8 text-accent mb-2" />
                  <CardTitle className="text-lg">CRM Integration</CardTitle>
                  <CardDescription>
                    Push leads directly to Salesforce, SAP C4C, HubSpot, or Pipedrive. Auto-populate all fields with one click.
                  </CardDescription>
                </CardHeader>
              </Card>

              <Card>
                <CardHeader>
                  <Filter className="h-8 w-8 text-primary mb-2" />
                  <CardTitle className="text-lg">Mobile-First Design</CardTitle>
                  <CardDescription>
                    Access your weekly call plan on the go. Filter by segment, stage, timeline, and deal size. Track ROI and time saved.
                  </CardDescription>
                </CardHeader>
              </Card>
            </div>
          </div>
        </section>

        {/* Live Lead Feed Demo */}
        <section id="live-leads" className="py-24">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                See ANAXA in Action
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                This week's hot opportunities across WA projects
              </p>
            </div>

            <div className="grid lg:grid-cols-2 gap-6 mb-8">
              {sampleLeads.slice(0, 4).map((lead) => (
                <LeadCard key={lead.id} lead={lead} />
              ))}
            </div>

            <div className="text-center">
              <p className="text-muted-foreground mb-4">
                Get access to 50+ opportunities like this every month
              </p>
              <Link href="/signup">
                <Button size="lg">
                  Start Your Free Trial
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* ROI Calculator */}
        <section className="py-24 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Calculate Your ROI
              </h2>
              <p className="text-lg text-muted-foreground">
                See how much time and money ANAXA will save your team
              </p>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>ROI Calculator</CardTitle>
                <CardDescription>Adjust the inputs to match your team</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Number of Sales Reps</label>
                    <Input
                      type="number"
                      value={roiInputs.reps}
                      onChange={(e) => setRoiInputs({ ...roiInputs, reps: parseInt(e.target.value) || 0 })}
                      min="1"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Average Rep Salary ($)</label>
                    <Input
                      type="text"
                      inputMode="numeric"
                      value={roiInputs.salary}
                      onChange={(e) => {
                        const value = e.target.value.replace(/[^0-9]/g, '');
                        setRoiInputs({ ...roiInputs, salary: parseInt(value) || 0 });
                      }}
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Hours/Week on Research</label>
                    <Input
                      type="number"
                      value={roiInputs.hoursPerWeek}
                      onChange={(e) => setRoiInputs({ ...roiInputs, hoursPerWeek: parseInt(e.target.value) || 0 })}
                      min="0"
                    />
                  </div>
                </div>

                <div className="border-t pt-6">
                  <h3 className="text-lg font-semibold mb-4">Your Annual Savings</h3>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Time Saved</span>
                        <span className="text-2xl font-bold text-accent">{roi.timeSaved} hours</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Cost Savings</span>
                        <span className="text-2xl font-bold text-accent">${roi.costSavings.toLocaleString()}</span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">Net ROI</span>
                        <span className="text-2xl font-bold text-secondary">${roi.netROI.toLocaleString()}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">ROI Multiple</span>
                        <span className="text-2xl font-bold text-secondary">{roi.roiMultiple}x</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-muted/50 rounded-lg p-4 text-center">
                  <p className="text-sm text-muted-foreground mb-3">
                    See these savings in your business
                  </p>
                  <Link href="/signup">
                    <Button size="lg" className="w-full md:w-auto">
                      Start Free Trial
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Pricing */}
        <section className="py-24">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Transparent Pricing. No Surprises.
              </h2>
              <p className="text-lg text-muted-foreground">
                From individual sales reps to full teams
              </p>
            </div>

            <div className="grid md:grid-cols-4 gap-6 max-w-7xl mx-auto">
              {/* Starter - $9.99 */}
              <Card>
                <CardHeader>
                  <CardTitle>Starter</CardTitle>
                  <CardDescription>For individual sales reps</CardDescription>
                  <div className="mt-4">
                    <div className="text-sm text-muted-foreground mb-1">2-week free trial</div>
                    <span className="text-4xl font-bold">$9.99</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">10 leads/month</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Basic AI scoring</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Email templates</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Weekly digest</span>
                    </li>
                  </ul>
                  <Button asChild variant="outline" className="w-full">
                    <Link href="/signup">
                      Start Free Trial
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Professional - $79 */}
              <Card className="border-primary shadow-lg relative">
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <Badge className="bg-secondary text-secondary-foreground">Most Popular</Badge>
                </div>
                <CardHeader>
                  <CardTitle>Professional</CardTitle>
                  <CardDescription>For solo sales professionals</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">$79</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">200 leads/month</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Advanced AI scoring</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Contact intelligence</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Custom segments</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Priority support</span>
                    </li>
                  </ul>
                  <Button asChild className="w-full">
                    <Link href="/signup">
                      Start 14-Day Trial
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Team - $799 */}
              <Card>
                <CardHeader>
                  <CardTitle>Team</CardTitle>
                  <CardDescription>For sales teams (up to 5)</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">$799</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Unlimited leads</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm"><strong>CRM integration</strong></span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Up to 5 sales reps</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Team analytics</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Dedicated support</span>
                    </li>
                  </ul>
                  <Button asChild className="w-full">
                    <Link href="/signup">
                      Start 14-Day Trial
                    </Link>
                  </Button>
                </CardContent>
              </Card>

              {/* Enterprise */}
              <Card>
                <CardHeader>
                  <CardTitle>Enterprise</CardTitle>
                  <CardDescription>For large teams (6+ reps)</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">Custom</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Unlimited everything</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">6+ sales reps</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">White-label option</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Custom integrations</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Account manager</span>
                    </li>
                  </ul>
                  <Button asChild variant="outline" className="w-full">
                    <Link href="/demo.html">
                      Contact Sales
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>

            <p className="text-center text-sm text-muted-foreground mt-8">
              All plans include access to WA project intelligence across all sectors. No credit card required for trial.
            </p>
          </div>
        </section>

        {/* Social Proof / Case Study */}
        <section className="py-24 bg-muted/30">
          <div className="container max-w-5xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Proven Results: 30-50% More Qualified Conversations
              </h2>
            </div>

            <Card className="border-primary/20">
              <CardContent className="pt-6">
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold mb-2">Company</h3>
                      <p className="text-muted-foreground">Leading industrial equipment supplier in WA</p>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Challenge</h3>
                      <p className="text-muted-foreground">
                        Sales team spent 15+ hours/week manually researching projects across ASX, ICN, and tender sites
                      </p>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-2">Solution</h3>
                      <p className="text-muted-foreground">
                        Implemented Sales Radar to automate lead intelligence and outreach preparation
                      </p>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-semibold mb-4">Results</h3>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                          <BarChart3 className="h-6 w-6 text-accent" />
                        </div>
                        <div>
                          <p className="font-semibold">12 hours/week saved per rep</p>
                          <p className="text-sm text-muted-foreground">More time for selling</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-full bg-secondary/10 flex items-center justify-center flex-shrink-0">
                          <TrendingUp className="h-6 w-6 text-secondary" />
                        </div>
                        <div>
                          <p className="font-semibold">40% increase in qualified outreach</p>
                          <p className="text-sm text-muted-foreground">Higher quality conversations</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Lightbulb className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold">3 major opportunities identified</p>
                          <p className="text-sm text-muted-foreground">In the first month</p>
                        </div>
                      </div>
                    </div>

                    <blockquote className="border-l-4 border-primary pl-4 italic text-muted-foreground mt-6">
                      "ANAXA changed how we find new business. We went from spending Monday mornings researching to spending them calling qualified leads with context. It's like having a research assistant who works weekends."
                    </blockquote>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Who We Are */}
        <section className="py-24 bg-muted/30">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Who We Are
                </h2>
                <p className="text-lg text-muted-foreground">
                  Built by sales professionals who understand the challenge
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 items-center">
                <div className="space-y-4">
                  <p className="text-lg">
                    ANAXA was founded by a team of business development managers who spent years manually tracking mining, construction, and energy projects across Western Australia. We know what it's like to spend Monday mornings sifting through ASX announcements, ICN updates, and tender sites—only to miss the one project that needed you.
                  </p>
                  <p className="text-muted-foreground">
                    We built ANAXA because we needed it ourselves. Our AI doesn't replace your expertise—it amplifies it. We handle the research, verification, and intelligence gathering so you can focus on what you do best: building relationships and closing deals.
                  </p>
                  <p className="text-muted-foreground">
                    Today, we serve sales teams across WA's project-driven industries, helping them win deals before their competitors even know the opportunity exists.
                  </p>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Our Mission</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <Target className="h-6 w-6 text-primary mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold mb-1">Outcome-Focused</h3>
                        <p className="text-sm text-muted-foreground">
                          We measure success by the deals you win, not the data we provide
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Check className="h-6 w-6 text-accent mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold mb-1">Verified Intelligence</h3>
                        <p className="text-sm text-muted-foreground">
                          Every lead is backed by a real source—no hallucinations, no guesswork
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="h-6 w-6 text-secondary mt-1 flex-shrink-0" />
                      <div>
                        <h3 className="font-semibold mb-1">Time is Your Asset</h3>
                        <p className="text-sm text-muted-foreground">
                          We give you back 10+ hours per week to spend on high-value activities
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="mt-12 text-center">
                <Link href="/about.html">
                  <Button variant="outline" size="lg">
                    Learn More About Our Story
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-24 bg-primary text-white">
          <div className="container text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Stop Researching and Start Selling?
            </h2>
            <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
              Join WA's leading industrial sales teams using ANAXA to win more deals
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/signup">
                <Button size="lg" variant="secondary" className="w-full sm:w-auto">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/demo.html">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent text-white border-white hover:bg-white/10">
                  Book a Demo
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
