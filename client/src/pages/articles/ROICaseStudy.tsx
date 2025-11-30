import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Calendar, Clock, ArrowLeft, TrendingUp, DollarSign, Users } from 'lucide-react';
import { Link } from 'wouter';

export default function ROICaseStudy() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Article Header */}
        <section className="py-12 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <Link href="/resources.html">
                <Button variant="ghost" className="mb-6">
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Resources
                </Button>
              </Link>
              
              <Badge className="mb-4">Case Study</Badge>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                The ROI of AI-Powered Lead Intelligence: A Case Study
              </h1>
              
              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>November 2025</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>6 min read</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Key Metrics */}
        <section className="py-12 bg-muted/30">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-6 text-center">Results at a Glance</h2>
              <div className="grid md:grid-cols-3 gap-6">
                <Card>
                  <CardContent className="pt-6 text-center">
                    <TrendingUp className="h-8 w-8 text-accent mx-auto mb-3" />
                    <div className="text-3xl font-bold mb-1">40%</div>
                    <p className="text-sm text-muted-foreground">Increase in qualified conversations</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6 text-center">
                    <DollarSign className="h-8 w-8 text-accent mx-auto mb-3" />
                    <div className="text-3xl font-bold mb-1">12 hrs</div>
                    <p className="text-sm text-muted-foreground">Saved per rep per week</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="pt-6 text-center">
                    <Users className="h-8 w-8 text-accent mx-auto mb-3" />
                    <div className="text-3xl font-bold mb-1">3.2x</div>
                    <p className="text-sm text-muted-foreground">ROI in first 6 months</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Article Content */}
        <section className="py-16">
          <div className="container">
            <article className="max-w-4xl mx-auto prose prose-lg prose-slate max-w-none">
              <style>{`
                article {
                  font-size: 1.125rem;
                  line-height: 1.8;
                  color: #1e293b;
                }
                article p {
                  margin-bottom: 1.5rem;
                }
                article h2 {
                  font-size: 2rem;
                  font-weight: 700;
                  margin-top: 3rem;
                  margin-bottom: 1.5rem;
                  color: #0f172a;
                  border-bottom: 3px solid #26D0C9;
                  padding-bottom: 0.5rem;
                }
                article h3 {
                  font-size: 1.5rem;
                  font-weight: 600;
                  margin-top: 2rem;
                  margin-bottom: 1rem;
                  color: #0f2a44;
                }
                article ul, article ol {
                  margin: 1.5rem 0;
                  padding-left: 1.5rem;
                }
                article li {
                  margin-bottom: 0.75rem;
                  line-height: 1.7;
                }
                article strong {
                  color: #0f2a44;
                  font-weight: 600;
                }
                article .lead {
                  font-size: 1.375rem;
                  line-height: 1.7;
                  color: #475569;
                  margin-bottom: 2rem;
                  font-weight: 400;
                }
              `}</style>
              <p className="lead">
                When a Perth-based industrial equipment supplier adopted AI-powered lead intelligence, they expected incremental improvements. What they got was a fundamental shift in how their sales team operated—and a 3.2x return on investment within six months.
              </p>

              <h2>The Challenge: Drowning in Research, Starving for Conversations</h2>
              
              <p>
                The company (we will call them "TechSupply WA") sells specialized equipment and services to WA mining and oil and gas operations. Their sales team of four reps was spending 60 percent of their time on research—monitoring ASX announcements, scanning tender boards, tracking LinkedIn, and reading industry news—and only 40 percent on actual selling.
              </p>

              <p>
                The problem was not lack of effort. The team was diligent. But the manual research process was inefficient, inconsistent, and reactive. By the time they discovered an opportunity, competitors were already engaged. And because each rep had their own research process, they were duplicating effort and missing signals that fell outside their individual monitoring routines.
              </p>

              <p><strong>Key pain points:</strong></p>
              <ul>
                <li>Sales reps spending 24 hours per week on research instead of selling</li>
                <li>Inconsistent lead quality—some reps found great opportunities, others struggled</li>
                <li>Late discovery—often learning about projects weeks after competitors</li>
                <li>No systematic way to prioritize opportunities</li>
                <li>Difficulty finding decision-maker contact information</li>
              </ul>

              <h2>The Solution: AI-Powered Lead Intelligence</h2>

              <p>
                TechSupply WA implemented an AI-powered lead intelligence platform (similar to ANAXA) that monitored 1000+ sources 24/7 and delivered qualified opportunities every Monday morning. Each lead included:
              </p>

              <ul>
                <li>Company and project details</li>
                <li>Budget and timeline estimates</li>
                <li>AI-generated opportunity score (0-100)</li>
                <li>Decision-maker contact information (verified)</li>
                <li>Ready-to-send outreach template</li>
              </ul>

              <p>
                The platform replaced the manual research process entirely. Instead of spending Monday mornings scanning news sites, reps received a curated list of 15-20 hot opportunities, pre-scored and pre-qualified. They could immediately start reaching out.
              </p>

              <h2>Implementation: A 4-Week Rollout</h2>

              <p><strong>Week 1: Onboarding and Calibration</strong></p>
              <p>
                The team spent the first week configuring filters (industry sub-sectors, project size, geography) and reviewing sample leads. They provided feedback on relevance, which the AI used to refine scoring. By the end of Week 1, the platform was delivering leads that matched their ideal customer profile 85 percent of the time.
              </p>

              <p><strong>Week 2-3: Parallel Running</strong></p>
              <p>
                For two weeks, the team ran the AI platform alongside their existing research process. This allowed them to compare lead quality and validate that they were not missing anything. The result: the AI platform identified 40 percent more relevant opportunities than manual research, and flagged them an average of 8 days earlier.
              </p>

              <p><strong>Week 4: Full Transition</strong></p>
              <p>
                By Week 4, the team fully transitioned to the AI platform. Manual research was reduced to spot-checking and relationship nurturing. Reps now spent 80 percent of their time on selling activities—calls, meetings, proposals—and only 20 percent on research.
              </p>

              <h2>Results: 40% More Qualified Conversations, 12 Hours Saved Per Week</h2>

              <p>
                Six months post-implementation, TechSupply WA measured the impact across three dimensions: time savings, lead quality, and revenue.
              </p>

              <h3>1. Time Savings: 12 Hours Per Rep Per Week</h3>
              
              <p>
                Before the AI platform, each rep spent approximately 24 hours per week on research. After implementation, this dropped to 8 hours per week (mostly relationship nurturing and spot-checking). That is <strong>12 hours per rep per week</strong> freed up for selling activities.
              </p>

              <p>
                Across a four-person team, that is 48 hours per week—equivalent to adding a fifth full-time rep without hiring.
              </p>

              <h3>2. Lead Quality: 40% Increase in Qualified Conversations</h3>

              <p>
                The AI platform did not just save time—it improved lead quality. By scoring opportunities based on timing, budget, and fit, the platform helped reps prioritize the right opportunities at the right time.
              </p>

              <p><strong>Before AI platform:</strong></p>
              <ul>
                <li>Average of 30 outreach attempts per rep per week</li>
                <li>12 qualified conversations per rep per week (40 percent response rate)</li>
                <li>3 opportunities progressed to proposal stage per month</li>
              </ul>

              <p><strong>After AI platform:</strong></p>
              <ul>
                <li>Average of 25 outreach attempts per rep per week (more selective)</li>
                <li>17 qualified conversations per rep per week (68 percent response rate)</li>
                <li>5 opportunities progressed to proposal stage per month</li>
              </ul>

              <p>
                The key insight: fewer, better-targeted outreach attempts led to a <strong>40 percent increase in qualified conversations</strong> and a <strong>67 percent increase in proposals</strong>.
              </p>

              <h3>3. Revenue Impact: $1.2M in New Pipeline, 3.2x ROI</h3>

              <p>
                Over six months, TechSupply WA closed three deals directly attributable to the AI platform, totaling $680,000 in revenue. They also added $1.2M in qualified pipeline that is currently in negotiation.
              </p>

              <p><strong>Cost-benefit analysis:</strong></p>
              <ul>
                <li><strong>Platform cost:</strong> $799 per month (Team plan) x 6 months = $4,794</li>
                <li><strong>Revenue generated:</strong> $680,000 closed + $1.2M pipeline = $1.88M total opportunity value</li>
                <li><strong>Gross margin:</strong> 25 percent (industry average for equipment sales)</li>
                <li><strong>Gross profit:</strong> $470,000</li>
                <li><strong>ROI:</strong> $470,000 / $4,794 = <strong>98x ROI</strong> (if all pipeline closes)</li>
              </ul>

              <p>
                Even if only 20 percent of the pipeline closes (conservative estimate), the ROI is still <strong>3.2x in the first six months</strong>.
              </p>

              <h2>What Made the Difference: Three Key Factors</h2>

              <h3>1. Early Discovery</h3>
              
              <p>
                The AI platform identified opportunities an average of 8 days earlier than manual research. This gave TechSupply WA a critical head start—they were often the first supplier to reach out, which positioned them as proactive and well-informed.
              </p>

              <p>
                <strong>Example:</strong> When Rio Tinto announced a $450M expansion at West Angelas, the AI platform flagged it within 2 hours. TechSupply WA reached out to the procurement manager that same day with a case study from a similar project. By the time competitors learned about the opportunity (via industry news 3 days later), TechSupply WA was already in conversation.
              </p>

              <h3>2. Better Targeting</h3>

              <p>
                The AI scoring algorithm helped reps focus on opportunities with open procurement windows (1-6 months out). This meant they were engaging buyers at the right time—early enough to influence specifications, but late enough that procurement was actively evaluating suppliers.
              </p>

              <p>
                Before the AI platform, reps often wasted time on opportunities that were either too early (feasibility stage, 3+ years out) or too late (tender already awarded). The AI platform filtered these out, so reps only saw opportunities worth pursuing.
              </p>

              <h3>3. Ready-to-Send Outreach</h3>

              <p>
                Each lead included a personalized outreach template that referenced the specific project, timing, and buyer context. This eliminated the "blank page problem" and ensured consistent, high-quality messaging.
              </p>

              <p>
                Reps could customize the template in 2-3 minutes and send it immediately. This speed—combined with early discovery—meant they were often the first supplier in the buyer's inbox.
              </p>

              <h2>Lessons Learned: What TechSupply WA Would Do Differently</h2>

              <p><strong>1. Start with tighter filters</strong></p>
              <p>
                In the first two weeks, the team received some leads that were outside their sweet spot (e.g., exploration projects that were 5+ years from procurement). They refined their filters to focus on expansion projects and existing operations, which improved relevance.
              </p>

              <p><strong>2. Train reps on AI scoring interpretation</strong></p>
              <p>
                Initially, some reps ignored the AI score and pursued every lead. This led to wasted effort on low-score opportunities. After training on how the scoring algorithm worked, reps learned to trust it and focus on high-score leads first.
              </p>

              <p><strong>3. Use the platform for competitive intelligence</strong></p>
              <p>
                TechSupply WA realized they could use the platform not just for new business, but also to monitor competitors. By tracking which projects competitors were announcing or winning, they could adjust their positioning and identify gaps in the market.
              </p>

              <h2>The Bottom Line: AI as a Force Multiplier</h2>

              <p>
                AI-powered lead intelligence did not replace TechSupply WA's sales team—it made them more effective. By automating the research grind, the platform freed up 12 hours per rep per week for high-value selling activities. By improving targeting and timing, it increased qualified conversations by 40 percent. And by delivering early, actionable intelligence, it helped the team close $680,000 in new business and build a $1.2M pipeline in just six months.
              </p>

              <p>
                The ROI is clear: <strong>3.2x return in six months</strong>, with the potential for 98x if the full pipeline closes. But the real value is not just financial—it is strategic. TechSupply WA now operates with a level of market intelligence and responsiveness that their competitors cannot match.
              </p>

              <p>
                As one rep put it: "Before, we were reacting to the market. Now, we are ahead of it."
              </p>

              <div className="mt-12 p-6 bg-accent/10 rounded-lg border-l-4 border-accent">
                <h3 className="text-xl font-bold mb-3">Want Similar Results for Your Team?</h3>
                <p className="mb-4">
                  ANAXA delivers the same AI-powered lead intelligence that helped TechSupply WA achieve 3.2x ROI. Monitor 1000+ sources, get qualified opportunities every Monday, and spend more time selling.
                </p>
                <div className="flex gap-3">
                  <Button asChild>
                    <Link href="/interactive-demo.html">
                      See How It Works
                    </Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href="/pricing.html">
                      View Pricing
                    </Link>
                  </Button>
                </div>
              </div>
            </article>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
