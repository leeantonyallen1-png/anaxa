import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Card, CardContent } from '@/components/ui/card';
import { Target, Eye, Zap, Users } from 'lucide-react';

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
          <div className="container">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Built by Sales Professionals,
                <br />
                For Sales Professionals
              </h1>
              <p className="text-xl text-muted-foreground mb-4">
                <em>"Hunt smarter, close faster"</em>
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We're two local lads from Perth who spent years in WA mining and oil & gas sales. 
                We got tired of spending 60% of our time researching leads instead of actually selling. 
                So we built ANAXA—the affordable AI tool we wished we'd had from day one.
              </p>
            </div>
          </div>
        </section>

        {/* The ANAXA Story */}
        <section className="py-20">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
                Why ANAXA?
              </h2>
              
              <div className="prose prose-lg max-w-none mb-12">
                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  The name <strong>ANAXA</strong> comes from <em>Anax</em>, the genus of the world's most 
                  successful hunter—the dragonfly. These incredible insects have a <strong>95% hunt success rate</strong>, 
                  the highest in the animal kingdom. They achieve this through three key advantages:
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 mb-12">
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex flex-col items-center text-center">
                      <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                        <Eye className="h-6 w-6 text-accent" />
                      </div>
                      <h3 className="font-bold mb-2">360° Vision</h3>
                      <p className="text-sm text-muted-foreground">
                        Dragonflies see opportunities from every angle. ANAXA monitors all WA mining and oil & gas signals 24/7.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex flex-col items-center text-center">
                      <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                        <Target className="h-6 w-6 text-accent" />
                      </div>
                      <h3 className="font-bold mb-2">Precision Targeting</h3>
                      <p className="text-sm text-muted-foreground">
                        They calculate trajectory and intercept prey mid-flight. We score leads and predict buying windows.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex flex-col items-center text-center">
                      <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center mb-4">
                        <Zap className="h-6 w-6 text-accent" />
                      </div>
                      <h3 className="font-bold mb-2">Lightning Speed</h3>
                      <p className="text-sm text-muted-foreground">
                        They strike before prey knows what's happening. You get hot leads with contacts every Monday morning.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <div className="bg-muted/30 rounded-lg p-8 mb-12">
                <p className="text-lg text-muted-foreground leading-relaxed">
                  Just like dragonflies dominate their hunting grounds, ANAXA helps you dominate your sales territory. 
                  We've taken nature's most efficient predator and turned its hunting strategy into AI-powered 
                  lead intelligence for WA sales professionals.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Our Story */}
        <section className="py-20 bg-muted/30">
          <div className="container">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
                Our Story
              </h2>
              
              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  We're not Silicon Valley tech bros—we're Perth sales professionals who've been in the trenches 
                  of WA's mining and oil & gas industries. We've cold-called procurement managers at Rio Tinto, 
                  chased expansion projects at Woodside, and competed for contracts at every major site from 
                  Pilbara to Karratha.
                </p>
                
                <p>
                  The problem? <strong>We were spending more time researching than selling.</strong> Scouring 
                  ASX announcements, tracking DMIRS approvals, monitoring tender boards, stalking LinkedIn for 
                  job postings that signal growth—it was exhausting. And expensive CRM tools? They cost more 
                  than our monthly car payments and didn't even tell us <em>who</em> to call or <em>when</em>.
                </p>
                
                <p>
                  So we built ANAXA for ourselves. An AI agent that does the research grind while we focus on 
                  what we're actually good at—building relationships and closing deals. We wanted it affordable 
                  enough for individual sales reps (because we remember what it's like starting out on commission-only), 
                  but powerful enough to compete with enterprise tools.
                </p>
                
                <p>
                  Now we're sharing it with the WA sales community. If you're tired of researching and ready to 
                  start selling, we built this for you. Welcome to the hunt.
                </p>
              </div>

              <div className="mt-12 text-center">
                <div className="inline-flex items-center gap-3 bg-primary/5 rounded-full px-6 py-3">
                  <Users className="h-5 w-5 text-primary" />
                  <span className="text-sm font-medium">
                    Made in Perth, WA 🦘 • Built for WA Sales Professionals
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Mission */}
        <section className="py-20">
          <div className="container">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our Mission
              </h2>
              <p className="text-xl text-muted-foreground leading-relaxed">
                To give every WA sales professional—from solo operators to enterprise teams—the same 
                AI-powered intelligence that only the big players could afford. We believe great salespeople 
                should spend their time selling, not researching. That's why we built ANAXA: to level the 
                playing field and help you hunt smarter, not harder.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
