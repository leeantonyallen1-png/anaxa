import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import { Link } from 'wouter';

export default function HotOpportunitiesWAMining() {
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
                How to Identify Hot Opportunities in WA Mining: A Guide for Sales Teams
              </h1>
              
              <div className="flex items-center gap-6 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <span>November 2025</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4" />
                  <span>8 min read</span>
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
                article table {
                  width: 100%;
                  margin: 2rem 0;
                  border-collapse: collapse;
                }
                article th {
                  background: #0f2a44;
                  color: white;
                  padding: 1rem;
                  text-align: left;
                  font-weight: 600;
                }
                article td {
                  padding: 1rem;
                  border-bottom: 1px solid #e2e8f0;
                }
                article tr:hover {
                  background: #f8fafc;
                }
              `}</style>
              <p className="lead">
                Western Australia's mining sector generates billions in procurement opportunities every year—but most sales teams miss the best deals because they're looking in the wrong places or arriving too late. This guide breaks down the signal types that matter and how to prioritize them based on procurement windows.
              </p>

              <h2>The Problem: Information Overload Without Context</h2>
              
              <p>
                If you're selling into WA mining, you're drowning in noise. ASX announcements, tender boards, LinkedIn job postings, DMIRS approvals, EPA submissions—there are hundreds of signals every week. But here's the catch: <strong>95% of these signals are either too early, too late, or irrelevant to your solution</strong>.
              </p>

              <p>
                The sales teams that win aren't the ones with the most leads—they're the ones who can identify the <em>right</em> opportunities at the <em>right time</em>. That requires understanding three things:
              </p>

              <ol>
                <li><strong>Signal types</strong> and what they actually mean</li>
                <li><strong>Procurement windows</strong> and when to engage</li>
                <li><strong>Qualification criteria</strong> to avoid wasting time</li>
              </ol>

              <h2>1. Signal Types: What to Monitor and Why</h2>

              <h3>ASX Announcements (High Priority)</h3>
              
              <p>
                ASX-listed miners are required to disclose material information publicly, which makes announcements a goldmine for sales intelligence. But not all announcements are created equal.
              </p>

              <p><strong>What to look for:</strong></p>
              <ul>
                <li><strong>Final Investment Decisions (FID)</strong> – The green light for capital expenditure. This is your starting gun. Procurement typically begins 3-6 months post-FID.</li>
                <li><strong>Feasibility study completions</strong> - Indicates the project is moving toward FID. Engage early to influence specifications.</li>
                <li><strong>Expansion approvals</strong> - Existing operations expanding capacity often have compressed timelines and prefer proven suppliers.</li>
                <li><strong>Production guidance upgrades</strong> - Signals increased throughput, which means maintenance contracts, equipment upgrades, and consumables.</li>
              </ul>

              <p><strong>What to ignore:</strong></p>
              <ul>
                <li>Exploration results (too early—procurement is 5-10 years away)</li>
                <li>Quarterly production reports (unless tied to expansion)</li>
                <li>Executive appointments (rarely procurement-relevant)</li>
              </ul>

              <p><strong>Example:</strong> In Q3 2024, Rio Tinto announced a $450M expansion at West Angelas. Within 48 hours, smart suppliers were reaching out to the procurement team with case studies from similar Pilbara expansions. The laggards waited for the tender—and by then, preferred suppliers were already shortlisted.</p>

              <h3>DMIRS Approvals (Medium-High Priority)</h3>

              <p>
                The Department of Mines, Industry Regulation and Safety (DMIRS) approvals are a leading indicator of project momentum. When a mining company secures approval for a Mining Proposal or Programme of Work (PoW), it means they're committed to spending capital.
              </p>

              <p><strong>What to look for:</strong></p>
              <ul>
                <li><strong>Mining Proposal approvals</strong> - Indicates imminent site work (civil, earthmoving, infrastructure)</li>
                <li><strong>Programme of Work approvals</strong> - Smaller-scale activities, but often precede larger expansions</li>
                <li><strong>Amendments to existing approvals</strong> - Signals scope changes or expansions</li>
              </ul>

              <p><strong>Pro tip:</strong> Cross-reference DMIRS approvals with ASX announcements. If a company gets DMIRS approval but hasn't announced it publicly, you're ahead of 90% of competitors.</p>

              <h3>Tender Boards (Low-Medium Priority)</h3>

              <p>
                By the time a tender hits a public board (Tenders WA, AusTender, company procurement portals), you're late. The buying committee has already defined specifications, shortlisted preferred suppliers, and set the budget. You're competing on price, not value.
              </p>

              <p><strong>When tenders are worth pursuing:</strong></p>
              <ul>
                <li>You have an existing relationship with the buyer</li>
                <li>You've influenced the specification early (pre-tender)</li>
                <li>It's a commodity product where price is the only differentiator</li>
              </ul>

              <p><strong>When to skip tenders:</strong></p>
              <ul>
                <li>You're seeing it for the first time on the tender board</li>
                <li>The specification clearly favors a competitor</li>
                <li>The timeline is compressed (less than 2 weeks to respond)</li>
              </ul>

              <p><strong>Better strategy:</strong> Use tenders as intelligence. If you missed this one, track the award and engage the buyer for the <em>next</em> procurement cycle.</p>

              <h3>LinkedIn Job Postings (Underrated Signal)</h3>

              <p>
                When a mining company posts roles like "Procurement Manager - Capital Projects" or "Project Manager - Expansion", it's a leading indicator of upcoming spend. Job postings often appear 6-12 months before tenders.
              </p>

              <p><strong>What to look for:</strong></p>
              <ul>
                <li>Procurement roles tied to specific projects (e.g., "Procurement Lead - Nolans Project")</li>
                <li>Project management roles for expansions or new builds</li>
                <li>Engineering roles for feasibility studies (early-stage signal)</li>
              </ul>

              <p><strong>Example:</strong> In early 2024, Arafura Resources posted a "Procurement Manager - Nolans Rare Earths Project" role. Smart suppliers reached out to the hiring manager (who was also the procurement decision-maker) before the role was even filled. By the time tenders went live, they were already on the shortlist.</p>

              <h3>EPA Approvals (Early-Stage Signal)</h3>

              <p>
                Environmental Protection Authority (EPA) approvals are required before major projects can proceed. These are very early-stage signals—procurement is typically 2-5 years away—but they're valuable for long-cycle sales.
              </p>

              <p><strong>Best use case:</strong> If you sell capital equipment or EPC services with long lead times, EPA approvals help you build relationships early and influence project design.</p>

              <h2>2. Prioritizing Opportunities: The Procurement Window Framework</h2>

              <p>
                Not all opportunities are equal. A $500M project in feasibility stage is less valuable than a $50M expansion starting next quarter—because the $50M project has an open procurement window <em>right now</em>.
              </p>

              <p><strong>Use this framework to prioritize:</strong></p>

              <table>
                <thead>
                  <tr>
                    <th>Signal Type</th>
                    <th>Procurement Window</th>
                    <th>Priority</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>FID Announcement</td>
                    <td>3-6 months</td>
                    <td>🔥 High</td>
                  </tr>
                  <tr>
                    <td>DMIRS Approval</td>
                    <td>1-3 months</td>
                    <td>🔥 High</td>
                  </tr>
                  <tr>
                    <td>Expansion Approval</td>
                    <td>2-4 months</td>
                    <td>🔥 High</td>
                  </tr>
                  <tr>
                    <td>Procurement Job Posting</td>
                    <td>6-12 months</td>
                    <td>⚠️ Medium</td>
                  </tr>
                  <tr>
                    <td>Feasibility Study Complete</td>
                    <td>12-18 months</td>
                    <td>⚠️ Medium</td>
                  </tr>
                  <tr>
                    <td>Public Tender</td>
                    <td>Immediate (but late)</td>
                    <td>⚠️ Medium</td>
                  </tr>
                  <tr>
                    <td>EPA Approval</td>
                    <td>24-60 months</td>
                    <td>ℹ️ Low (long-cycle)</td>
                  </tr>
                </tbody>
              </table>

              <p><strong>Rule of thumb:</strong> Focus on signals with procurement windows of 1-6 months. That's the sweet spot where buyers are actively evaluating suppliers but haven't locked in decisions yet.</p>

              <h2>3. Qualification Criteria: Avoid Time-Wasters</h2>

              <p>
                Not every opportunity is worth pursuing. Before you invest time in outreach, qualify the lead against these criteria:
              </p>

              <h3>Budget Fit</h3>
              <p>
                Does the project budget align with your solution? If you sell $50K software and the project is a $2B mine build, you're a rounding error. Conversely, if you sell $5M capital equipment and the project budget is $20M, there's no room for you.
              </p>

              <h3>Geographic Fit</h3>
              <p>
                Can you service this location? Pilbara projects often require FIFO support, local inventory, and 24/7 availability. If you're Perth-based with no regional presence, you'll struggle to compete against suppliers with Karratha or Port Hedland operations.
              </p>

              <h3>Relationship Fit</h3>
              <p>
                Do you have an existing relationship with the buyer? If yes, prioritize. If no, can you get a warm introduction? Cold outreach to Tier-1 miners (Rio, BHP, Woodside) has a less than 5% response rate. Warm introductions have a 40%+ response rate.
              </p>

              <h3>Timing Fit</h3>
              <p>
                Is the procurement window open? If the project is in feasibility, you have time to build a relationship. If the tender closes in 2 weeks and you're just hearing about it, skip it.
              </p>

              <h2>Putting It All Together: A Real Example</h2>

              <p>
                Let's say you sell industrial pumps to mining operations. Here's how you'd prioritize three opportunities:
              </p>

              <p><strong>Opportunity A:</strong> Rio Tinto announces $450M West Angelas expansion (ASX announcement, FID approved)</p>
              <ul>
                <li><strong>Budget fit:</strong> ✅ Large capital project, pumps are a line item</li>
                <li><strong>Geographic fit:</strong> ✅ Pilbara, you have regional support</li>
                <li><strong>Relationship fit:</strong> ⚠️ No existing relationship, but you've worked with Rio on other sites</li>
                <li><strong>Timing fit:</strong> ✅ Procurement window opens in 3-6 months</li>
                <li><strong>Priority:</strong> 🔥 High - Reach out immediately with case studies from similar expansions</li>
              </ul>

              <p><strong>Opportunity B:</strong> New lithium explorer gets EPA approval for feasibility study</p>
              <ul>
                <li><strong>Budget fit:</strong> ❓ Unknown (feasibility stage)</li>
                <li><strong>Geographic fit:</strong> ✅ Goldfields, serviceable</li>
                <li><strong>Relationship fit:</strong> ❌ No relationship, junior miner</li>
                <li><strong>Timing fit:</strong> ❌ Procurement 3-5 years away</li>
                <li><strong>Priority:</strong> ℹ️ Low - Add to CRM for long-term nurture, but do not prioritize</li>
              </ul>

              <p><strong>Opportunity C:</strong> Tender posted for pump maintenance contract at existing Pilbara mine</p>
              <ul>
                <li><strong>Budget fit:</strong> ✅ Matches your service offering</li>
                <li><strong>Geographic fit:</strong> ✅ Pilbara, you have regional support</li>
                <li><strong>Relationship fit:</strong> ❌ No existing relationship</li>
                <li><strong>Timing fit:</strong> ❌ Tender closes in 10 days, you're seeing it late</li>
                <li><strong>Priority:</strong> ⚠️ Medium - Respond if you have capacity, but do not expect to win. Use it as intelligence for next cycle.</li>
              </ul>

              <h2>The Bottom Line</h2>

              <p>
                Identifying hot opportunities in WA mining is not about monitoring more sources - it is about monitoring the <em>right</em> sources and knowing how to interpret the signals. Focus on ASX announcements, DMIRS approvals, and LinkedIn job postings. Prioritize opportunities with 1-6 month procurement windows. Qualify ruthlessly based on budget, geography, relationships, and timing.
              </p>

              <p>
                The sales teams that win in WA mining are not the ones with the biggest databases - they are the ones who show up early, with context, and with a point of view. That's the difference between being a vendor and being a trusted advisor.
              </p>

              <div className="mt-12 p-6 bg-accent/10 rounded-lg border-l-4 border-accent">
                <h3 className="text-xl font-bold mb-3">Want This Intelligence Delivered to Your Inbox?</h3>
                <p className="mb-4">
                  ANAXA monitors 1000+ sources 24/7 and delivers hot WA mining and oil & gas opportunities every Monday morning—with contact details, AI scoring, and ready-to-send outreach templates.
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
