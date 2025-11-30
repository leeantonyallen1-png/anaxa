import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';

export default function ProcurementCycles() {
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
              
              <Badge className="mb-4">Industry Insights</Badge>
              
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Understanding WA Mining Procurement Cycles: When to Engage
              </h1>
              
              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>November 2025</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>10 min read</span>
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
                Selling into WA mining is not like selling SaaS or consumer products. Procurement cycles are measured in months or years, decision-makers are risk-averse, and timing is everything. This guide breaks down the five stages of a mining procurement cycle and tells you exactly when to engage for maximum impact.
              </p>

              <h2>Why Procurement Cycles Matter</h2>
              
              <p>
                In most B2B sales, you can reach out anytime and start a conversation. But in mining, procurement follows a rigid, sequential process tied to project phases. Engage too early, and you are wasting time on a buyer who will not make a decision for years. Engage too late, and you are competing on price against suppliers who shaped the specification.
              </p>

              <p>
                The sweet spot is the <strong>specification and evaluation phase</strong>—typically 3-9 months before a tender goes live. This is when buyers are actively researching solutions, open to input, and building their shortlist. If you are not in the conversation during this window, you are probably not winning the deal.
              </p>

              <h2>The 5 Stages of a Mining Procurement Cycle</h2>

              <div className="grid md:grid-cols-1 gap-6 my-8">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold">1</span>
                      Exploration and Feasibility (2-10 years)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-2"><strong>What is happening:</strong> The mining company is exploring a resource, conducting feasibility studies, and determining if the project is economically viable.</p>
                    <p className="text-sm text-muted-foreground mb-2"><strong>Procurement activity:</strong> None. Budgets are not approved, timelines are uncertain, and procurement is years away.</p>
                    <p className="text-sm text-muted-foreground"><strong>Should you engage?</strong> Only if you sell capital equipment or EPC services with very long sales cycles. Even then, focus on relationship-building, not selling.</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold">2</span>
                      Final Investment Decision (FID) (6-18 months)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-2"><strong>What is happening:</strong> The board has approved the project. Budgets are locked, timelines are set, and the project moves from feasibility to execution.</p>
                    <p className="text-sm text-muted-foreground mb-2"><strong>Procurement activity:</strong> High. The procurement team is building specifications, researching suppliers, and preparing to issue RFIs (Request for Information) or RFPs (Request for Proposal).</p>
                    <p className="text-sm text-muted-foreground"><strong>Should you engage?</strong> Yes. This is your starting gun. Reach out within 2-4 weeks of the FID announcement with case studies, technical specs, and a clear value proposition.</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold">3</span>
                      Specification and Evaluation (3-9 months)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-2"><strong>What is happening:</strong> The procurement team is defining technical specifications, evaluating suppliers, and building a shortlist. This is the most critical phase.</p>
                    <p className="text-sm text-muted-foreground mb-2"><strong>Procurement activity:</strong> Very high. Buyers are meeting with suppliers, reviewing case studies, and conducting site visits. They are open to input and influence.</p>
                    <p className="text-sm text-muted-foreground"><strong>Should you engage?</strong> Absolutely. This is your best opportunity to shape the specification, demonstrate value, and get shortlisted. If you are not in the conversation now, you are probably not winning.</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold">4</span>
                      Tender and Negotiation (1-6 months)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-2"><strong>What is happening:</strong> The tender is live. Shortlisted suppliers submit proposals, and the procurement team evaluates them based on price, technical fit, and risk.</p>
                    <p className="text-sm text-muted-foreground mb-2"><strong>Procurement activity:</strong> High, but focused on evaluation and negotiation. The shortlist is locked—new suppliers are rarely added at this stage.</p>
                    <p className="text-sm text-muted-foreground"><strong>Should you engage?</strong> Only if you are already shortlisted. If you are seeing the tender for the first time, you are too late. Use it as intelligence for the next cycle.</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary text-primary-foreground font-bold">5</span>
                      Contract Award and Execution (ongoing)
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground mb-2"><strong>What is happening:</strong> The contract is awarded, and the supplier begins delivery. The procurement cycle is complete.</p>
                    <p className="text-sm text-muted-foreground mb-2"><strong>Procurement activity:</strong> Low. The focus shifts to contract management and performance.</p>
                    <p className="text-sm text-muted-foreground"><strong>Should you engage?</strong> No, unless you are the winning supplier. If you lost, conduct a debrief and use the learnings for the next opportunity.</p>
                  </CardContent>
                </Card>
              </div>

              <h2>When to Engage: The Optimal Window</h2>

              <p>
                The optimal engagement window is <strong>Stage 2 (FID) through Stage 3 (Specification and Evaluation)</strong>. This is typically 3-9 months before a tender goes live. During this window:
              </p>

              <ul>
                <li>Buyers are actively researching solutions</li>
                <li>Specifications are still being defined (you can influence them)</li>
                <li>Shortlists are being built (you can get on them)</li>
                <li>Buyers are open to meetings, site visits, and technical discussions</li>
              </ul>

              <p>
                If you wait until Stage 4 (Tender), you are competing on price against suppliers who shaped the specification. If you engage in Stage 1 (Exploration), you are wasting time on a buyer who will not make a decision for years.
              </p>

              <h2>How to Identify the Procurement Stage</h2>

              <p>
                Most mining companies do not publicly announce "we are now in the specification phase." You have to infer the stage from public signals. Here is how:
              </p>

              <h3>Stage 1: Exploration and Feasibility</h3>
              <p><strong>Signals:</strong></p>
              <ul>
                <li>EPA approvals for exploration or feasibility studies</li>
                <li>ASX announcements about exploration results or resource estimates</li>
                <li>Feasibility study completions (Pre-Feasibility or Definitive Feasibility)</li>
              </ul>
              <p><strong>Timeline to procurement:</strong> 2-10 years</p>

              <h3>Stage 2: Final Investment Decision (FID)</h3>
              <p><strong>Signals:</strong></p>
              <ul>
                <li>ASX announcements with "Final Investment Decision" or "FID approved"</li>
                <li>Board approvals for capital expenditure</li>
                <li>Financing announcements (debt, equity raises tied to specific projects)</li>
              </ul>
              <p><strong>Timeline to procurement:</strong> 3-9 months</p>

              <h3>Stage 3: Specification and Evaluation</h3>
              <p><strong>Signals:</strong></p>
              <ul>
                <li>LinkedIn job postings for procurement managers or project managers tied to specific projects</li>
                <li>DMIRS approvals for Mining Proposals or Programme of Work</li>
                <li>Industry news about supplier meetings or site visits</li>
                <li>RFI (Request for Information) notices</li>
              </ul>
              <p><strong>Timeline to procurement:</strong> 1-6 months</p>

              <h3>Stage 4: Tender and Negotiation</h3>
              <p><strong>Signals:</strong></p>
              <ul>
                <li>Public tenders on Tenders WA, AusTender, or company procurement portals</li>
                <li>RFP (Request for Proposal) notices</li>
              </ul>
              <p><strong>Timeline to procurement:</strong> Immediate (but you are late)</p>

              <h3>Stage 5: Contract Award</h3>
              <p><strong>Signals:</strong></p>
              <ul>
                <li>ASX announcements about contract awards</li>
                <li>Press releases from winning suppliers</li>
              </ul>
              <p><strong>Timeline to procurement:</strong> Complete</p>

              <h2>Case Study: Rio Tinto West Angelas Expansion</h2>

              <p>
                Let us walk through a real example to see how this works in practice.
              </p>

              <p><strong>Stage 1: Feasibility (2020-2022)</strong></p>
              <p>
                Rio Tinto conducted feasibility studies for the West Angelas expansion. Suppliers who engaged during this phase were building relationships, but no procurement was happening.
              </p>

              <p><strong>Stage 2: FID (March 2024)</strong></p>
              <p>
                Rio Tinto announced a $450M FID approval for the West Angelas expansion. This was the starting gun. Smart suppliers reached out within 2 weeks with case studies from similar Pilbara expansions.
              </p>

              <p><strong>Stage 3: Specification and Evaluation (April-September 2024)</strong></p>
              <p>
                Rio Tinto's procurement team spent 6 months defining specifications, meeting with suppliers, and building a shortlist. Suppliers who engaged early (April-May) had the most influence. Suppliers who waited until August were competing for the last spot on the shortlist.
              </p>

              <p><strong>Stage 4: Tender and Negotiation (October 2024-January 2025)</strong></p>
              <p>
                Tenders went live in October. Only shortlisted suppliers were invited. New suppliers who saw the tender on a public board were too late—the shortlist was locked.
              </p>

              <p><strong>Stage 5: Contract Award (February 2025)</strong></p>
              <p>
                Contracts were awarded in February. The procurement cycle was complete.
              </p>

              <p><strong>Key takeaway:</strong> The optimal engagement window was April-September 2024 (6 months). Suppliers who engaged in April had 6 months to build relationships and influence specifications. Suppliers who engaged in October had 0 months—they were competing on price against suppliers who shaped the spec.</p>

              <h2>Engagement Tactics by Stage</h2>

              <h3>Stage 2: FID (Engage Immediately)</h3>
              <p><strong>Goal:</strong> Get on the radar and demonstrate relevance.</p>
              <p><strong>Tactics:</strong></p>
              <ul>
                <li>Send a congratulatory email referencing the FID announcement</li>
                <li>Attach a case study from a similar project</li>
                <li>Offer a brief call to discuss how you supported similar expansions</li>
                <li>Connect on LinkedIn with the procurement manager and project manager</li>
              </ul>
              <p><strong>Example message:</strong> "Hi Sarah, congratulations on the West Angelas FID approval. We supported similar Pilbara expansions for BHP and Fortescue—would love to share how we reduced downtime by 30 percent. Are you open to a quick call next week?"</p>

              <h3>Stage 3: Specification and Evaluation (Engage Aggressively)</h3>
              <p><strong>Goal:</strong> Influence the specification, demonstrate value, and get shortlisted.</p>
              <p><strong>Tactics:</strong></p>
              <ul>
                <li>Offer a site visit to a similar project where you delivered results</li>
                <li>Provide technical whitepapers or case studies that address their specific challenges</li>
                <li>Introduce them to your technical experts for a deep-dive discussion</li>
                <li>Share insights from similar projects (lessons learned, common pitfalls)</li>
                <li>Follow up every 2-3 weeks with value-added content</li>
              </ul>
              <p><strong>Example message:</strong> "Hi Sarah, following up on our call last week. I have attached a case study from the BHP South Flank expansion showing how we reduced installation time by 20 percent. Happy to arrange a site visit if that would be helpful."</p>

              <h3>Stage 4: Tender (Only If Shortlisted)</h3>
              <p><strong>Goal:</strong> Submit a competitive proposal and differentiate on value, not just price.</p>
              <p><strong>Tactics:</strong></p>
              <ul>
                <li>Respond to the tender with a detailed, tailored proposal</li>
                <li>Highlight your unique value proposition (not just price)</li>
                <li>Reference your previous conversations and how you addressed their concerns</li>
                <li>Offer a post-award implementation plan that de-risks delivery</li>
              </ul>
              <p><strong>If you are not shortlisted:</strong> Do not waste time on a long-shot tender response. Use it as intelligence for the next cycle.</p>

              <h2>The Bottom Line</h2>

              <p>
                Mining procurement cycles are long, sequential, and rigid. The optimal engagement window is <strong>3-9 months before a tender goes live</strong>—during the FID and specification phases. Engage too early, and you are wasting time. Engage too late, and you are competing on price.
              </p>

              <p>
                To win in WA mining, you need to:
              </p>

              <ol>
                <li>Monitor public signals (ASX announcements, DMIRS approvals, LinkedIn job postings) to identify the procurement stage</li>
                <li>Engage immediately after FID approval (within 2-4 weeks)</li>
                <li>Stay engaged during the specification phase (3-9 months) to influence the outcome</li>
                <li>Only respond to tenders if you are already shortlisted</li>
              </ol>

              <p>
                The teams that win are not the ones with the best product—they are the ones who show up at the right time, with the right message, and stay engaged until the deal closes.
              </p>

              <div className="mt-12 p-6 bg-accent/10 rounded-lg border-l-4 border-accent">
                <h3 className="text-xl font-bold mb-3">Never Miss the Procurement Window Again</h3>
                <p className="mb-4">
                  ANAXA monitors 1000+ sources 24/7 and alerts you the moment a WA mining project hits the optimal engagement window. Get FID announcements, DMIRS approvals, and procurement job postings delivered every Monday morning.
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
