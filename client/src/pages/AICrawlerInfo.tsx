import { Database, Shield, CheckCircle2, AlertCircle, ExternalLink, Search, FileText, TrendingUp, Clock, Globe, Zap } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function AICrawlerInfo() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Header />
      {/* Hero Section */}
      <section className="bg-[#0F2A44] text-white py-20">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              How ANAXA's AI Crawler Works
            </h1>
            <p className="text-xl text-white/80 leading-relaxed">
              Transparent, verifiable, and built for trust. Learn how our AI-powered system finds, verifies, and delivers project intelligence without inventing data.
            </p>
          </div>
        </div>
      </section>

      {/* Core Philosophy */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-teal-50 border-l-4 border-[#26D0C9] p-8 rounded-r-lg mb-12">
              <h2 className="text-2xl font-bold text-[#0F2A44] mb-4">Our Core Principle</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                <strong>AI is how we search, not how we invent.</strong> Every project, contact, and opportunity in ANAXA comes from a real, verifiable source. Our AI helps us find and process information faster—but it never creates data from thin air.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works - Step by Step */}
      <section className="py-16 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-[#0F2A44] mb-12">
              The ANAXA Intelligence Pipeline
            </h2>

            <div className="space-y-8">
              {/* Step 1: Data Collection */}
              <div className="bg-white rounded-lg shadow-md p-8 border-l-4 border-[#26D0C9]">
                <div className="flex items-start gap-4">
                  <div className="bg-[#26D0C9] text-white rounded-full p-3 flex-shrink-0">
                    <Database className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-[#0F2A44] mb-3">
                      Step 1: Continuous Source Monitoring
                    </h3>
                    <p className="text-gray-700 mb-4 leading-relaxed">
                      Our crawler monitors <strong>1000+ trusted data sources</strong> every day, including:
                    </p>
                    <div className="grid md:grid-cols-2 gap-4 mb-4">
                      <div className="bg-slate-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-[#0F2A44] mb-2">Government & Regulatory</h4>
                        <ul className="text-sm text-gray-700 space-y-1">
                          <li>• ASX (Australian Securities Exchange)</li>
                          <li>• DMIRS (WA Mining Approvals)</li>
                          <li>• EPA (Environmental Approvals)</li>
                          <li>• AusTender & Tenders WA</li>
                          <li>• ICN Gateway</li>
                        </ul>
                      </div>
                      <div className="bg-slate-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-[#0F2A44] mb-2">News & Industry</h4>
                        <ul className="text-sm text-gray-700 space-y-1">
                          <li>• Australian Financial Review</li>
                          <li>• Business News WA</li>
                          <li>• Reuters Energy & Mining</li>
                          <li>• Mining.com & Upstream Oil & Gas</li>
                          <li>• Trade publications</li>
                        </ul>
                      </div>
                      <div className="bg-slate-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-[#0F2A44] mb-2">Company Sources</h4>
                        <ul className="text-sm text-gray-700 space-y-1">
                          <li>• Company newsrooms</li>
                          <li>• Investor presentations</li>
                          <li>• Project announcements</li>
                          <li>• Annual reports</li>
                        </ul>
                      </div>
                      <div className="bg-slate-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-[#0F2A44] mb-2">Hiring Signals</h4>
                        <ul className="text-sm text-gray-700 space-y-1">
                          <li>• LinkedIn job postings</li>
                          <li>• Seek & industry job boards</li>
                          <li>• Project manager hirings</li>
                          <li>• Contractor mobilisation signals</li>
                        </ul>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 italic">
                      <Clock className="w-4 h-4 inline mr-1" />
                      Crawling frequency: Every 6 hours for high-priority sources, daily for others
                    </p>
                  </div>
                </div>
              </div>

              {/* Step 2: AI-Powered Discovery */}
              <div className="bg-white rounded-lg shadow-md p-8 border-l-4 border-[#26D0C9]">
                <div className="flex items-start gap-4">
                  <div className="bg-[#26D0C9] text-white rounded-full p-3 flex-shrink-0">
                    <Search className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-[#0F2A44] mb-3">
                      Step 2: AI-Powered Discovery & Extraction
                    </h3>
                    <p className="text-gray-700 mb-4 leading-relaxed">
                      Our AI models scan and extract relevant project information from thousands of documents, announcements, and news articles. The AI identifies:
                    </p>
                    <ul className="space-y-2 text-gray-700 mb-4">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-[#26D0C9] flex-shrink-0 mt-0.5" />
                        <span><strong>Project names and descriptions</strong> (e.g., "Elizabeth Hill Phase 2 Drilling")</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-[#26D0C9] flex-shrink-0 mt-0.5" />
                        <span><strong>Company and operator details</strong> (e.g., West Coast Silver, Rio Tinto)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-[#26D0C9] flex-shrink-0 mt-0.5" />
                        <span><strong>Budget and value estimates</strong> (e.g., $15-25M capex)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-[#26D0C9] flex-shrink-0 mt-0.5" />
                        <span><strong>Timelines and project phases</strong> (e.g., "Mobilisation October 2025")</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-[#26D0C9] flex-shrink-0 mt-0.5" />
                        <span><strong>Contractor awards and procurement signals</strong></span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-[#26D0C9] flex-shrink-0 mt-0.5" />
                        <span><strong>Geographic location</strong> (Pilbara, Perth Basin, Karratha, etc.)</span>
                      </li>
                    </ul>
                    <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                      <p className="text-sm text-gray-700">
                        <AlertCircle className="w-4 h-4 inline text-amber-600 mr-1" />
                        <strong>Important:</strong> The AI never generates project data. It only extracts information that exists in the source documents. Every extracted field is linked back to its original source.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 3: Verification */}
              <div className="bg-white rounded-lg shadow-md p-8 border-l-4 border-[#26D0C9]">
                <div className="flex items-start gap-4">
                  <div className="bg-[#26D0C9] text-white rounded-full p-3 flex-shrink-0">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-[#0F2A44] mb-3">
                      Step 3: Multi-Layer Verification
                    </h3>
                    <p className="text-gray-700 mb-4 leading-relaxed">
                      Before any project enters the ANAXA feed, it goes through rigorous verification:
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="bg-[#26D0C9]/10 rounded-full p-2">
                          <FileText className="w-5 h-5 text-[#26D0C9]" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-[#0F2A44]">Source Validation</h4>
                          <p className="text-sm text-gray-600">Every project must have a direct link to an original source (ASX announcement, tender notice, news article). No source = no entry.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="bg-[#26D0C9]/10 rounded-full p-2">
                          <Clock className="w-5 h-5 text-[#26D0C9]" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-[#0F2A44]">Recency Check</h4>
                          <p className="text-sm text-gray-600">Projects must have activity in the last 6 months. Stale projects are automatically archived unless new developments emerge.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="bg-[#26D0C9]/10 rounded-full p-2">
                          <CheckCircle2 className="w-5 h-5 text-[#26D0C9]" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-[#0F2A44]">Cross-Reference Validation</h4>
                          <p className="text-sm text-gray-600">AI cross-checks project details across multiple sources to ensure consistency and accuracy.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="bg-[#26D0C9]/10 rounded-full p-2">
                          <Globe className="w-5 h-5 text-[#26D0C9]" />
                        </div>
                        <div>
                          <h4 className="font-semibold text-[#0F2A44]">Geographic Filtering</h4>
                          <p className="text-sm text-gray-600">Projects are verified to be in Western Australia (or your target region) with specific location data.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 4: AI Scoring */}
              <div className="bg-white rounded-lg shadow-md p-8 border-l-4 border-[#26D0C9]">
                <div className="flex items-start gap-4">
                  <div className="bg-[#26D0C9] text-white rounded-full p-3 flex-shrink-0">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-[#0F2A44] mb-3">
                      Step 4: Intelligent Lead Scoring
                    </h3>
                    <p className="text-gray-700 mb-4 leading-relaxed">
                      Each verified project receives an AI-generated score (Hot/Warm) based on multiple factors:
                    </p>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-slate-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-[#0F2A44] mb-2">Signal Strength</h4>
                        <p className="text-sm text-gray-700">Recent contract awards, mobilisation announcements, and procurement activity increase the score.</p>
                      </div>
                      <div className="bg-slate-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-[#0F2A44] mb-2">Timing & Urgency</h4>
                        <p className="text-sm text-gray-700">Projects entering active phases (construction, commissioning) score higher than early-stage planning.</p>
                      </div>
                      <div className="bg-slate-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-[#0F2A44] mb-2">Budget Fit</h4>
                        <p className="text-sm text-gray-700">Project size and capex aligned with your typical deal size increases relevance.</p>
                      </div>
                      <div className="bg-slate-50 p-4 rounded-lg">
                        <h4 className="font-semibold text-[#0F2A44] mb-2">Procurement Stage</h4>
                        <p className="text-sm text-gray-700">Projects with open tenders, contractor shortlists, or evaluation phases score higher.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 5: Contact Intelligence */}
              <div className="bg-white rounded-lg shadow-md p-8 border-l-4 border-[#26D0C9]">
                <div className="flex items-start gap-4">
                  <div className="bg-[#26D0C9] text-white rounded-full p-3 flex-shrink-0">
                    <Zap className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-[#0F2A44] mb-3">
                      Step 5: Contact Intelligence & Enrichment
                    </h3>
                    <p className="text-gray-700 mb-4 leading-relaxed">
                      For each project, our AI identifies key decision-makers and enriches contact data:
                    </p>
                    <ul className="space-y-2 text-gray-700 mb-4">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-[#26D0C9] flex-shrink-0 mt-0.5" />
                        <span><strong>Procurement managers</strong> and project directors</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-[#26D0C9] flex-shrink-0 mt-0.5" />
                        <span><strong>Engineering leads</strong> and technical decision-makers</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-[#26D0C9] flex-shrink-0 mt-0.5" />
                        <span><strong>Contractor operations managers</strong> (for subcontractor opportunities)</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-[#26D0C9] flex-shrink-0 mt-0.5" />
                        <span><strong>Verified email addresses</strong> and LinkedIn profiles (92% accuracy rate)</span>
                      </li>
                    </ul>
                    <p className="text-sm text-gray-600 italic">
                      Contact data is refreshed weekly to maintain accuracy. Bounced emails are flagged and updated.
                    </p>
                  </div>
                </div>
              </div>

              {/* Step 6: Delivery */}
              <div className="bg-white rounded-lg shadow-md p-8 border-l-4 border-[#26D0C9]">
                <div className="flex items-start gap-4">
                  <div className="bg-[#26D0C9] text-white rounded-full p-3 flex-shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-[#0F2A44] mb-3">
                      Step 6: Daily Delivery & Updates
                    </h3>
                    <p className="text-gray-700 mb-4 leading-relaxed">
                      Fresh leads are added to your ANAXA feed every morning by <strong>6am AWST</strong>. You receive:
                    </p>
                    <ul className="space-y-2 text-gray-700">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-[#26D0C9] flex-shrink-0 mt-0.5" />
                        <span>Prioritized list of Hot and Warm opportunities</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-[#26D0C9] flex-shrink-0 mt-0.5" />
                        <span>Project context and "Why Now" reasoning</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-[#26D0C9] flex-shrink-0 mt-0.5" />
                        <span>Decision-maker contacts with verified details</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-[#26D0C9] flex-shrink-0 mt-0.5" />
                        <span>Pre-written outreach templates tailored to each project</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="w-5 h-5 text-[#26D0C9] flex-shrink-0 mt-0.5" />
                        <span>Direct links to original source documents for verification</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Details */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center text-[#0F2A44] mb-12">
              Technical Details & Transparency
            </h2>

            <div className="space-y-6">
              <div className="bg-slate-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-[#0F2A44] mb-3">
                  What AI Models Do We Use?
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  ANAXA uses a combination of natural language processing (NLP) models for text extraction, classification models for project categorization, and scoring algorithms for lead prioritization. We use established models (GPT-4, Claude) for understanding context, not for generating fictional data.
                </p>
              </div>

              <div className="bg-slate-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-[#0F2A44] mb-3">
                  How Do We Prevent AI Hallucinations?
                </h3>
                <p className="text-gray-700 leading-relaxed mb-3">
                  AI hallucinations (making up data) are prevented through strict constraints:
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-[#26D0C9] font-bold">•</span>
                    <span>AI is only used for <strong>extraction and classification</strong>, never generation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#26D0C9] font-bold">•</span>
                    <span>Every data point must have a <strong>source URL</strong> attached</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#26D0C9] font-bold">•</span>
                    <span>Projects without verifiable sources are <strong>automatically rejected</strong></span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#26D0C9] font-bold">•</span>
                    <span>Human review flags suspicious or inconsistent data for manual verification</span>
                  </li>
                </ul>
              </div>

              <div className="bg-slate-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-[#0F2A44] mb-3">
                  How Often Is Data Updated?
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  <strong>Daily crawls:</strong> New projects are added every morning by 6am AWST.<br />
                  <strong>Contact refresh:</strong> Email addresses and LinkedIn profiles are re-verified weekly.<br />
                  <strong>Project archival:</strong> Projects with no activity in 6 months are automatically archived unless new developments emerge.
                </p>
              </div>

              <div className="bg-slate-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-[#0F2A44] mb-3">
                  What Happens If Data Is Wrong?
                </h3>
                <p className="text-gray-700 leading-relaxed">
                  If you find incorrect or outdated information, you can flag it directly in the ANAXA platform. Our team reviews flagged projects within 24 hours and updates or removes them. We also track accuracy metrics and continuously improve our verification processes.
                </p>
              </div>

              <div className="bg-slate-50 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-[#0F2A44] mb-3">
                  Privacy & Data Security
                </h3>
                <p className="text-gray-700 leading-relaxed mb-3">
                  All data in ANAXA is sourced from <strong>publicly available sources</strong>. We do not:
                </p>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <span className="text-[#26D0C9] font-bold">•</span>
                    <span>Scrape private databases or paywalled content</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#26D0C9] font-bold">•</span>
                    <span>Use your CRM data to train AI models</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#26D0C9] font-bold">•</span>
                    <span>Resell or share your usage data with third parties</span>
                  </li>
                </ul>
                <p className="text-gray-700 leading-relaxed mt-3">
                  All data is encrypted in transit and at rest. We are GDPR compliant and follow Australian Privacy Principles.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#0F2A44] text-white">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">
              See ANAXA's AI Crawler in Action
            </h2>
            <p className="text-xl text-white/80 mb-8">
              Start your free 2-week trial and get access to verified project intelligence delivered daily.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/"
                className="inline-block bg-[#26D0C9] text-[#0F2A44] px-8 py-4 rounded-lg font-semibold hover:bg-[#1fb8b1] transition-colors"
              >
                Start Free Trial
              </a>
              <a
                href="/demo.html"
                className="inline-block bg-white/10 text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/20 transition-colors border border-white/20"
              >
                Book a Demo
              </a>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
