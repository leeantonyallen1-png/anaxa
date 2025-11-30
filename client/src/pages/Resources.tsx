import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { BookOpen, Calendar, Download, CheckCircle2, FileText, TrendingUp, MapPin } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'wouter';
import { toast } from 'sonner';

const articles = [
  {
    title: 'How to Identify Hot Opportunities in WA Mining: A Guide for Sales Teams',
    description: 'Breakdown of signal types (ASX awards, tender announcements, EPA approvals) and how to prioritize based on procurement windows.',
    date: 'November 2025',
    readTime: '8 min read',
    href: '/articles/hot-opportunities-wa-mining',
  },
  {
    title: 'The ROI of AI-Powered Lead Intelligence: A Case Study',
    description: 'Detailed case study showing 12 hours/week saved per rep and 40% increase in qualified conversations.',
    date: 'November 2025',
    readTime: '6 min read',
    href: '/articles/roi-case-study',
  },
  {
    title: '5 Mistakes Industrial Sales Teams Make with Lead Generation',
    description: 'Common pitfalls including relying on inbound only, generic outreach, and missing procurement windows.',
    date: 'November 2025',
    readTime: '7 min read',
    href: '/articles/lead-gen-mistakes',
  },
  {
    title: 'Understanding WA Mining Procurement Cycles: When to Engage',
    description: 'Breakdown of project phases from concept to mobilisation and best engagement timing for each phase.',
    date: 'November 2025',
    readTime: '10 min read',
    href: '/articles/procurement-cycles',
  },
];

const reportHighlights = [
  '25+ Major WA Mining & Oil & Gas Projects Starting in 2025',
  'Project Values, Timelines & Procurement Windows',
  'Key Decision-Makers & Contact Intelligence',
  'Geographic Breakdown (Pilbara, Goldfields, Perth Basin)',
  'Commodity Focus (Iron Ore, Lithium, Gold, LNG)',
  'Estimated Procurement Budgets & Supplier Opportunities',
];

export default function Resources() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.company) {
      toast.error('Please fill in all fields');
      return;
    }

    // Simulate form submission
    setSubmitted(true);
    toast.success('Report download link sent to your email!');
  };

  const handleDownload = () => {
    toast.success('Downloading 2025 WA Mining Projects Report...');
    // In production, this would trigger actual PDF download
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Lead Magnet Section */}
        <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container">
            <div className="max-w-6xl mx-auto">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Left: Report Preview */}
                <div>
                  <Badge className="mb-4">Free Download</Badge>
                  <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    2025 WA Mining Projects Report
                  </h1>
                  <p className="text-xl text-muted-foreground mb-6">
                    Get the complete list of major mining and oil & gas projects starting in Western Australia in 2025. 
                    Includes timelines, budgets, key contacts, and procurement windows.
                  </p>

                  <div className="bg-card border rounded-lg p-6 mb-6">
                    <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
                      <FileText className="h-5 w-5 text-accent" />
                      What is Inside:
                    </h3>
                    <ul className="space-y-3">
                      {reportHighlights.map((highlight, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center gap-6 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Download className="h-4 w-4" />
                      <span>1,247 downloads</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <TrendingUp className="h-4 w-4" />
                      <span>Updated monthly</span>
                    </div>
                  </div>
                </div>

                {/* Right: Email Capture Form */}
                <div>
                  {!submitted ? (
                    <Card className="shadow-xl">
                      <CardHeader>
                        <CardTitle className="text-2xl">Download Your Free Report</CardTitle>
                        <CardDescription className="text-base">
                          Enter your details below to receive the 2025 WA Mining Projects Report instantly.
                        </CardDescription>
                      </CardHeader>
                      <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-4">
                          <div>
                            <Label htmlFor="name">Full Name *</Label>
                            <Input
                              id="name"
                              type="text"
                              placeholder="John Smith"
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                              required
                            />
                          </div>

                          <div>
                            <Label htmlFor="email">Work Email *</Label>
                            <Input
                              id="email"
                              type="email"
                              placeholder="john@company.com"
                              value={formData.email}
                              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                              required
                            />
                          </div>

                          <div>
                            <Label htmlFor="company">Company Name *</Label>
                            <Input
                              id="company"
                              type="text"
                              placeholder="Your Company"
                              value={formData.company}
                              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                              required
                            />
                          </div>

                          <Button type="submit" className="w-full" size="lg">
                            <Download className="mr-2 h-4 w-4" />
                            Get Free Report
                          </Button>

                          <p className="text-xs text-muted-foreground text-center">
                            By downloading, you agree to receive occasional emails about ANAXA. 
                            Unsubscribe anytime.
                          </p>
                        </form>
                      </CardContent>
                    </Card>
                  ) : (
                    <Card className="shadow-xl bg-accent/5 border-accent">
                      <CardHeader>
                        <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4 mx-auto">
                          <CheckCircle2 className="h-6 w-6 text-accent" />
                        </div>
                        <CardTitle className="text-2xl text-center">Check Your Email!</CardTitle>
                        <CardDescription className="text-base text-center">
                          We have sent the 2025 WA Mining Projects Report to <strong>{formData.email}</strong>
                        </CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <Button onClick={handleDownload} className="w-full" size="lg">
                          <Download className="mr-2 h-4 w-4" />
                          Download Report Now
                        </Button>

                        <div className="text-center">
                          <p className="text-sm text-muted-foreground mb-3">
                            Want to get fresh leads like these delivered every Monday?
                          </p>
                          <Button variant="outline" size="lg" asChild>
                            <Link href="/pricing.html">Start Free Trial</Link>
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Sample Projects Preview */}
        <section className="py-16 bg-muted/30">
          <div className="container">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl font-bold mb-8 text-center">
                Sample Projects from the Report
              </h2>
              
              <div className="grid md:grid-cols-3 gap-6">
                <Card>
                  <CardHeader>
                    <Badge className="w-fit mb-2">Iron Ore</Badge>
                    <CardTitle className="text-lg">Rio Tinto West Angelas Expansion</CardTitle>
                    <CardDescription>
                      <div className="flex items-center gap-1 mt-2">
                        <MapPin className="h-4 w-4" />
                        <span>Pilbara, WA</span>
                      </div>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Value:</span>
                        <span className="font-semibold">$450M</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Timeline:</span>
                        <span className="font-semibold">Q2 2025</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Stage:</span>
                        <span className="font-semibold text-accent">Procurement</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <Badge className="w-fit mb-2">Lithium</Badge>
                    <CardTitle className="text-lg">Pilbara Minerals P1000 Project</CardTitle>
                    <CardDescription>
                      <div className="flex items-center gap-1 mt-2">
                        <MapPin className="h-4 w-4" />
                        <span>Pilgangoora, WA</span>
                      </div>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Value:</span>
                        <span className="font-semibold">$560M</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Timeline:</span>
                        <span className="font-semibold">Q3 2025</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Stage:</span>
                        <span className="font-semibold text-accent">FID Approved</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <Badge className="w-fit mb-2">LNG</Badge>
                    <CardTitle className="text-lg">Woodside Pluto Train 2</CardTitle>
                    <CardDescription>
                      <div className="flex items-center gap-1 mt-2">
                        <MapPin className="h-4 w-4" />
                        <span>Karratha, WA</span>
                      </div>
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Value:</span>
                        <span className="font-semibold">$12B</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Timeline:</span>
                        <span className="font-semibold">Q1 2025</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Stage:</span>
                        <span className="font-semibold text-accent">Construction</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <p className="text-center text-muted-foreground mt-8">
                + 22 more projects with full contact details and procurement timelines in the complete report
              </p>
            </div>
          </div>
        </section>

        {/* Blog Articles Section */}
        <section className="py-20">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Latest Articles & Insights
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Learn best practices for industrial sales and lead generation in WA mining and oil & gas
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {articles.map((article, idx) => (
                <Card key={idx} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>{article.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <BookOpen className="h-4 w-4" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>
                    <CardTitle className="text-xl">{article.title}</CardTitle>
                    <CardDescription className="text-base mt-2">
                      {article.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link href={article.href} className="text-primary hover:underline font-medium">
                      Read Article →
                    </Link>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
