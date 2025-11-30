import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight, CheckCircle2, TrendingUp, User, Mail, Building2, DollarSign, Calendar, Target } from 'lucide-react';
import { useState } from 'react';

const demoLead = {
  company: "Rio Tinto - West Angelas Mine",
  signal: "ASX Announcement: $450M expansion project approved",
  industry: "Iron Ore Mining",
  location: "Pilbara, WA",
  budget: "$450M",
  timeline: "Q2 2025 - Q4 2026",
  score: 92,
  contact: {
    name: "Sarah Mitchell",
    title: "Procurement Manager - Capital Projects",
    email: "s.mitchell@riotinto.com",
    linkedin: "linkedin.com/in/sarahmitchell-mining",
    phone: "+61 8 9xxx xxxx"
  },
  outreach: {
    subject: "Supporting Rio Tinto's West Angelas Expansion",
    body: `Hi Sarah,

I noticed Rio Tinto just announced the $450M West Angelas expansion project—congratulations on the approval!

Given the scale of capital equipment procurement for this project, I wanted to reach out. At [Your Company], we've supported similar Pilbara expansions with [your solution], helping teams like yours [specific value proposition].

I'd love to share how we've helped other mining operators in the region reduce [pain point] by [metric]. Would you be open to a quick 15-minute call next week?

Best regards,
[Your Name]`
  }
};

export default function InteractiveDemo() {
  const [currentStep, setCurrentStep] = useState(0);

  const steps = [
    {
      id: 0,
      title: "Lead Discovery",
      description: "ANAXA monitors 1000+ sources 24/7 for WA mining & oil & gas signals",
      icon: Target
    },
    {
      id: 1,
      title: "AI Scoring",
      description: "Our algorithm evaluates timing, budget, and fit in seconds",
      icon: TrendingUp
    },
    {
      id: 2,
      title: "Contact Intelligence",
      description: "We find the right decision-maker with verified contact details",
      icon: User
    },
    {
      id: 3,
      title: "Ready-to-Send Outreach",
      description: "AI generates personalized email template based on the opportunity",
      icon: Mail
    }
  ];

  const nextStep = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const resetDemo = () => {
    setCurrentStep(0);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero */}
        <section className="py-16 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center">
              <Badge className="mb-4">Interactive Demo</Badge>
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                See How ANAXA Turns Market Signals Into Sales Conversations
              </h1>
              <p className="text-xl text-muted-foreground">
                Walk through a real example: from discovering a $450M Rio Tinto expansion to having a personalized outreach ready in minutes.
              </p>
            </div>
          </div>
        </section>

        {/* Progress Steps */}
        <section className="py-12 border-b">
          <div className="container">
            <div className="max-w-5xl mx-auto">
              <div className="flex items-center justify-between">
                {steps.map((step, index) => (
                  <div key={step.id} className="flex items-center flex-1">
                    <div className="flex flex-col items-center flex-1">
                      <div
                        className={`h-12 w-12 rounded-full flex items-center justify-center mb-2 transition-all ${
                          index <= currentStep
                            ? 'bg-accent text-white'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {index < currentStep ? (
                          <CheckCircle2 className="h-6 w-6" />
                        ) : (
                          <step.icon className="h-6 w-6" />
                        )}
                      </div>
                      <p className={`text-sm font-medium text-center ${index <= currentStep ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {step.title}
                      </p>
                    </div>
                    {index < steps.length - 1 && (
                      <div
                        className={`h-1 flex-1 mx-2 transition-all ${
                          index < currentStep ? 'bg-accent' : 'bg-muted'
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Demo Content */}
        <section className="py-16">
          <div className="container">
            <div className="max-w-5xl mx-auto">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-2xl">{steps[currentStep].title}</CardTitle>
                  <CardDescription className="text-base">{steps[currentStep].description}</CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Step 0: Lead Discovery */}
                  {currentStep === 0 && (
                    <div className="space-y-6">
                      <div className="bg-muted/30 rounded-lg p-6 border-l-4 border-accent">
                        <div className="flex items-start gap-4">
                          <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                            <Building2 className="h-5 w-5 text-accent" />
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge variant="outline" className="bg-accent/10 text-accent border-accent">
                                New Signal Detected
                              </Badge>
                              <span className="text-xs text-muted-foreground">2 hours ago</span>
                            </div>
                            <h3 className="font-bold text-lg mb-2">{demoLead.company}</h3>
                            <p className="text-muted-foreground mb-3">{demoLead.signal}</p>
                            <div className="grid grid-cols-2 gap-3 text-sm">
                              <div>
                                <span className="text-muted-foreground">Industry:</span>
                                <span className="ml-2 font-medium">{demoLead.industry}</span>
                              </div>
                              <div>
                                <span className="text-muted-foreground">Location:</span>
                                <span className="ml-2 font-medium">{demoLead.location}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-primary/5 rounded-lg p-6">
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <Target className="h-5 w-5 text-primary" />
                          How We Found This
                        </h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                            <span>Monitored ASX announcements for capital projects</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                            <span>Tracked DMIRS approvals for Pilbara expansions</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                            <span>Cross-referenced with procurement hiring signals</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* Step 1: AI Scoring */}
                  {currentStep === 1 && (
                    <div className="space-y-6">
                      <div className="text-center py-8">
                        <div className="inline-flex items-center justify-center h-32 w-32 rounded-full bg-gradient-to-br from-accent/20 to-accent/5 mb-4">
                          <span className="text-5xl font-bold text-accent">{demoLead.score}</span>
                        </div>
                        <p className="text-lg font-semibold">Lead Score: {demoLead.score}/100</p>
                        <p className="text-sm text-muted-foreground">Excellent Opportunity</p>
                      </div>

                      <div className="grid md:grid-cols-3 gap-4">
                        <Card>
                          <CardContent className="pt-6">
                            <div className="flex items-center gap-3 mb-2">
                              <DollarSign className="h-5 w-5 text-accent" />
                              <span className="font-semibold">Budget</span>
                            </div>
                            <p className="text-2xl font-bold mb-1">{demoLead.budget}</p>
                            <p className="text-xs text-muted-foreground">High-value opportunity</p>
                          </CardContent>
                        </Card>

                        <Card>
                          <CardContent className="pt-6">
                            <div className="flex items-center gap-3 mb-2">
                              <Calendar className="h-5 w-5 text-accent" />
                              <span className="font-semibold">Timeline</span>
                            </div>
                            <p className="text-sm font-bold mb-1">{demoLead.timeline}</p>
                            <p className="text-xs text-muted-foreground">Procurement starting Q2</p>
                          </CardContent>
                        </Card>

                        <Card>
                          <CardContent className="pt-6">
                            <div className="flex items-center gap-3 mb-2">
                              <TrendingUp className="h-5 w-5 text-accent" />
                              <span className="font-semibold">Urgency</span>
                            </div>
                            <p className="text-2xl font-bold mb-1">High</p>
                            <p className="text-xs text-muted-foreground">Reach out within 48hrs</p>
                          </CardContent>
                        </Card>
                      </div>

                      <div className="bg-primary/5 rounded-lg p-6">
                        <h4 className="font-semibold mb-3">Why This Score?</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                            <span><strong>Large budget ($450M)</strong> indicates significant procurement needs</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                            <span><strong>Recent announcement</strong> means you're early in the buying cycle</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                            <span><strong>Tier-1 operator</strong> with established procurement processes</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                            <span><strong>Pilbara location</strong> matches your target geography</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* Step 2: Contact Intelligence */}
                  {currentStep === 2 && (
                    <div className="space-y-6">
                      <div className="bg-muted/30 rounded-lg p-6">
                        <div className="flex items-start gap-4">
                          <div className="h-16 w-16 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                            <User className="h-8 w-8 text-accent" />
                          </div>
                          <div className="flex-1">
                            <h3 className="font-bold text-xl mb-1">{demoLead.contact.name}</h3>
                            <p className="text-muted-foreground mb-4">{demoLead.contact.title}</p>
                            
                            <div className="grid md:grid-cols-2 gap-3">
                              <div className="flex items-center gap-2 text-sm">
                                <Mail className="h-4 w-4 text-muted-foreground" />
                                <span className="font-mono">{demoLead.contact.email}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm">
                                <Building2 className="h-4 w-4 text-muted-foreground" />
                                <span>{demoLead.contact.linkedin}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="bg-primary/5 rounded-lg p-6">
                        <h4 className="font-semibold mb-3 flex items-center gap-2">
                          <Target className="h-5 w-5 text-primary" />
                          How We Found Sarah
                        </h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                            <span>Identified key decision-maker from LinkedIn job postings</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                            <span>Verified email format against Rio Tinto's corporate structure</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                            <span>Cross-referenced with procurement team announcements</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                            <span>Confirmed role relevance to capital projects</span>
                          </li>
                        </ul>
                      </div>

                      <div className="flex items-center gap-2 p-4 bg-accent/10 rounded-lg border border-accent/20">
                        <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0" />
                        <p className="text-sm">
                          <strong>Contact verified:</strong> Sarah has been in this role for 18 months and is actively involved in West Angelas procurement.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Outreach Template */}
                  {currentStep === 3 && (
                    <div className="space-y-6">
                      <div className="bg-muted/30 rounded-lg p-6 border-l-4 border-accent">
                        <div className="mb-4">
                          <label className="text-sm font-medium text-muted-foreground">Subject Line</label>
                          <p className="font-semibold mt-1">{demoLead.outreach.subject}</p>
                        </div>
                        
                        <div>
                          <label className="text-sm font-medium text-muted-foreground">Email Body</label>
                          <div className="mt-2 p-4 bg-background rounded border">
                            <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed">
                              {demoLead.outreach.body}
                            </pre>
                          </div>
                        </div>
                      </div>

                      <div className="bg-primary/5 rounded-lg p-6">
                        <h4 className="font-semibold mb-3">What Makes This Effective?</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                            <span><strong>Timely reference:</strong> Mentions the recent announcement to show you're paying attention</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                            <span><strong>Relevant context:</strong> References similar Pilbara projects to establish credibility</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                            <span><strong>Value-focused:</strong> Leads with how you can help, not what you're selling</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                            <span><strong>Low-friction CTA:</strong> Asks for 15 minutes, not a full demo</span>
                          </li>
                        </ul>
                      </div>

                      <div className="flex items-center gap-2 p-4 bg-accent/10 rounded-lg border border-accent/20">
                        <Mail className="h-5 w-5 text-accent flex-shrink-0" />
                        <p className="text-sm">
                          <strong>Ready to send:</strong> Copy this template into your email client or CRM and customize with your company details.
                        </p>
                      </div>
                    </div>
                  )}

                  {/* Navigation Buttons */}
                  <div className="flex items-center justify-between mt-8 pt-6 border-t">
                    <Button
                      variant="outline"
                      onClick={prevStep}
                      disabled={currentStep === 0}
                    >
                      Previous Step
                    </Button>

                    <div className="text-sm text-muted-foreground">
                      Step {currentStep + 1} of {steps.length}
                    </div>

                    {currentStep < steps.length - 1 ? (
                      <Button onClick={nextStep}>
                        Next Step
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    ) : (
                      <Button onClick={resetDemo} variant="outline">
                        Start Over
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* CTA */}
              {currentStep === steps.length - 1 && (
                <div className="mt-12 text-center">
                  <Card className="border-2 border-accent/20 bg-accent/5">
                    <CardContent className="pt-8 pb-8">
                      <h3 className="text-2xl font-bold mb-4">
                        This Entire Process Takes 2 Minutes
                      </h3>
                      <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                        Imagine getting 10-200 opportunities like this every month, delivered to your inbox every Monday morning. That's ANAXA.
                      </p>
                      <div className="flex items-center justify-center gap-4">
                        <Button size="lg" asChild>
                          <a href="/signup">
                            Start Free Trial
                          </a>
                        </Button>
                        <Button size="lg" variant="outline" asChild>
                          <a href="/pricing.html">
                            View Pricing
                          </a>
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              )}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
