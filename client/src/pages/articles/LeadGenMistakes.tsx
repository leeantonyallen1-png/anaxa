import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, ArrowLeft, AlertTriangle } from 'lucide-react';
import { Link } from 'wouter';

export default function LeadGenMistakes() {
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
              
              <Badge className="mb-4">Sales Strategy</Badge>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                5 Mistakes Industrial Sales Teams Make with Lead Generation
              </h1>
              
              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>November 2025</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>7 min read</span>
                </div>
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
                Most industrial sales teams are working hard on lead generation—but they are making the same five mistakes that kill conversion rates and waste time. Here is how to fix them.
              </p>

              <h2>Mistake #1: Relying on Inbound Only</h2>
              
              <div className="flex items-start gap-3 p-4 bg-red-50 border-l-4 border-red-500 rounded my-6">
                <AlertTriangle className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-red-900 mb-1">The Problem</p>
                  <p className="text-red-800 text-sm mb-0">
                    Industrial buyers do not fill out web forms or download whitepapers. They call suppliers they already know or ask for referrals. If you are waiting for inbound leads, you are invisible.
                  </p>
                </div>
              </div>

              <p>
                Inbound marketing works for SaaS and consumer products, but it fails in industrial B2B. Why? Because procurement managers at mining and oil and gas companies are not Googling "best industrial pumps" or downloading "The Ultimate Guide to Equipment Maintenance." They are calling the suppliers they worked with on the last project or asking their network for recommendations.
              </p>

              <p>
                If your lead generation strategy is "post content and hope they find us," you are losing to competitors who show up proactively with context and a point of view.
              </p>

              <p><strong>The Fix: Outbound with Context</strong></p>
              <p>
                Shift to outbound prospecting, but do it intelligently. Do not cold-call with generic pitches. Instead, monitor market signals (ASX announcements, DMIRS approvals, LinkedIn job postings) and reach out when there is a clear trigger event. Reference the specific project, demonstrate you understand their challenges, and offer relevant case studies.
              </p>

              <p><strong>Example:</strong> Instead of "Hi, we sell pumps," try "Hi Sarah, I saw Rio Tinto just announced the West Angelas expansion. We supported similar Pilbara expansions for BHP and Fortescue—would love to share how we reduced downtime by 30 percent. Are you open to a quick call next week?"</p>

              <h2>Mistake #2: Generic Outreach That Ignores Timing</h2>

              <div className="flex items-start gap-3 p-4 bg-red-50 border-l-4 border-red-500 rounded my-6">
                <AlertTriangle className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-red-900 mb-1">The Problem</p>
                  <p className="text-red-800 text-sm mb-0">
                    Sending the same pitch to every prospect, regardless of where they are in the buying cycle, results in low response rates and wasted effort.
                  </p>
                </div>
              </div>

              <p>
                Timing is everything in industrial sales. A procurement manager who just secured FID approval is actively evaluating suppliers. A procurement manager whose project is in feasibility (3 years from procurement) is not. If you pitch both the same way, you will annoy one and miss the other.
              </p>

              <p>
                Generic outreach—"We are a leading supplier of X, can we set up a call?"—signals that you have not done your homework. It gets deleted.
              </p>

              <p><strong>The Fix: Tailor Messaging to Procurement Stage</strong></p>
              <p>
                Segment your outreach based on where the buyer is in the procurement cycle:
              </p>

              <ul>
                <li><strong>FID approved (1-6 months to procurement):</strong> Lead with urgency and case studies. "We know procurement starts soon—here is how we helped similar projects hit timelines."</li>
                <li><strong>Feasibility stage (12-24 months to procurement):</strong> Lead with education and relationship-building. "We have worked on 10+ Pilbara expansions—happy to share lessons learned if helpful."</li>
                <li><strong>Tender live (immediate):</strong> Lead with differentiation. "We saw the tender—here is why our solution is uniquely suited to this project."</li>
              </ul>

              <p>
                The message changes based on timing. One size does not fit all.
              </p>

              <h2>Mistake #3: Chasing Every Lead (No Qualification)</h2>

              <div className="flex items-start gap-3 p-4 bg-red-50 border-l-4 border-red-500 rounded my-6">
                <AlertTriangle className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-red-900 mb-1">The Problem</p>
                  <p className="text-red-800 text-sm mb-0">
                    Treating every lead as equal wastes time on low-probability opportunities and leaves high-value leads under-resourced.
                  </p>
                </div>
              </div>

              <p>
                Many sales teams operate on volume—more leads equals more sales. But in industrial B2B, this is a trap. Not all leads are worth pursuing. A $10M project with a 5 percent win probability is less valuable than a $2M project with a 50 percent win probability.
              </p>

              <p>
                If you are spending equal time on every lead, you are under-investing in your best opportunities and over-investing in time-wasters.
              </p>

              <p><strong>The Fix: Score and Prioritize</strong></p>
              <p>
                Implement a lead scoring system based on four criteria:
              </p>

              <ol>
                <li><strong>Budget fit:</strong> Does the project size match your solution?</li>
                <li><strong>Timing fit:</strong> Is the procurement window open (1-6 months)?</li>
                <li><strong>Geographic fit:</strong> Can you service this location?</li>
                <li><strong>Relationship fit:</strong> Do you have an existing relationship or warm intro?</li>
              </ol>

              <p>
                Leads that score high on all four get immediate attention. Leads that score low get deprioritized or disqualified. This ensures your best reps are working on your best opportunities.
              </p>

              <h2>Mistake #4: Missing the Procurement Window</h2>

              <div className="flex items-start gap-3 p-4 bg-red-50 border-l-4 border-red-500 rounded my-6">
                <AlertTriangle className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-red-900 mb-1">The Problem</p>
                  <p className="text-red-800 text-sm mb-0">
                    Discovering opportunities too late—after specifications are locked and preferred suppliers are shortlisted—means you are competing on price, not value.
                  </p>
                </div>
              </div>

              <p>
                The biggest mistake industrial sales teams make is showing up late. By the time a tender hits a public board, the buying committee has already:
              </p>

              <ul>
                <li>Defined specifications (often influenced by preferred suppliers)</li>
                <li>Shortlisted 2-3 vendors</li>
                <li>Set the budget</li>
              </ul>

              <p>
                If you are just learning about the opportunity at the tender stage, you are competing on price against suppliers who shaped the specification. You will lose.
              </p>

              <p><strong>The Fix: Early Engagement</strong></p>
              <p>
                The goal is to engage 3-6 months before the tender goes live—during the specification phase. This is when buyers are most open to input and when you can influence the outcome.
              </p>

              <p><strong>How to get early:</strong></p>
              <ul>
                <li>Monitor ASX announcements for FID approvals and expansion announcements</li>
                <li>Track DMIRS approvals for mining proposals and PoW approvals</li>
                <li>Watch LinkedIn for procurement job postings tied to specific projects</li>
                <li>Set up Google Alerts for key companies and project names</li>
              </ul>

              <p>
                The earlier you engage, the more influence you have. Late engagement means you are a price-taker, not a value-creator.
              </p>

              <h2>Mistake #5: No Follow-Up System</h2>

              <div className="flex items-start gap-3 p-4 bg-red-50 border-l-4 border-red-500 rounded my-6">
                <AlertTriangle className="h-5 w-5 text-red-500 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-red-900 mb-1">The Problem</p>
                  <p className="text-red-800 text-sm mb-0">
                    Reaching out once and giving up after no response means you are leaving money on the table. Most deals require 5-7 touchpoints.
                  </p>
                </div>
              </div>

              <p>
                Industrial procurement cycles are long—6 to 18 months from first contact to contract. If your follow-up strategy is "send one email and hope they reply," you are losing deals to competitors who stay top-of-mind.
              </p>

              <p>
                Research shows that 80 percent of sales require 5 or more follow-ups, but 44 percent of salespeople give up after one attempt. In industrial B2B, persistence (with value) wins.
              </p>

              <p><strong>The Fix: Structured Follow-Up Cadence</strong></p>
              <p>
                Implement a multi-touch follow-up system that adds value at each stage:
              </p>

              <ul>
                <li><strong>Touch 1 (Day 0):</strong> Initial outreach with project-specific context</li>
                <li><strong>Touch 2 (Day 3):</strong> Follow-up email with case study or whitepaper</li>
                <li><strong>Touch 3 (Day 7):</strong> LinkedIn connection request with personalized note</li>
                <li><strong>Touch 4 (Day 14):</strong> Phone call or voicemail</li>
                <li><strong>Touch 5 (Day 21):</strong> Email with industry insight or relevant news</li>
                <li><strong>Touch 6 (Day 30):</strong> Final follow-up: "Should I close your file or is there a better time to reconnect?"</li>
              </ul>

              <p>
                Each touchpoint should add value—share a case study, reference a relevant project, offer an introduction to a technical expert. Never follow up with "just checking in."
              </p>

              <h2>Bonus Mistake: Ignoring Existing Customers</h2>

              <p>
                The easiest leads to convert are the ones you already have. Existing customers know your quality, trust your team, and have shorter sales cycles. Yet many industrial sales teams focus 90 percent of their effort on new business and 10 percent on account management.
              </p>

              <p>
                This is backwards. In industrial B2B, 60-70 percent of revenue should come from existing customers (expansions, renewals, cross-sell). If you are not systematically monitoring your customer base for new opportunities, you are leaving money on the table.
              </p>

              <p><strong>The Fix: Account-Based Monitoring</strong></p>
              <p>
                Set up alerts for your existing customers. When they announce a new project, expansion, or acquisition, you should be the first supplier they hear from. Use the same market intelligence tools you use for prospecting, but apply them to your install base.
              </p>

              <h2>The Bottom Line</h2>

              <p>
                Lead generation in industrial B2B is not about volume—it is about precision. Avoid these five mistakes:
              </p>

              <ol>
                <li>Relying on inbound only (shift to outbound with context)</li>
                <li>Generic outreach (tailor messaging to procurement stage)</li>
                <li>Chasing every lead (score and prioritize)</li>
                <li>Missing the procurement window (engage early)</li>
                <li>No follow-up system (structured multi-touch cadence)</li>
              </ol>

              <p>
                The teams that win are not the ones with the most leads—they are the ones who show up early, with context, and stay engaged until the deal closes.
              </p>

              <div className="mt-12 p-6 bg-accent/10 rounded-lg border-l-4 border-accent">
                <h3 className="text-xl font-bold mb-3">Stop Making These Mistakes</h3>
                <p className="mb-4">
                  ANAXA helps you avoid all five mistakes by delivering early, qualified opportunities with context and contact details. Show up first, with the right message, at the right time.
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
