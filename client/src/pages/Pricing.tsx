import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Check } from 'lucide-react';
import { Link } from 'wouter';
import { useAuth } from "@/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { toast } from "sonner";

export default function Pricing() {
  const { user, isAuthenticated } = useAuth();
  const { data: subscription } = trpc.subscription.getCurrent.useQuery(undefined, {
    enabled: isAuthenticated,
  });

  const handleStartTrial = (tier: 'starter' | 'professional') => {
    if (!isAuthenticated) {
      // Redirect to signup with tier parameter
      window.location.href = `/signup?tier=${tier}`;
      return;
    }

    // If already subscribed, show upgrade flow
    if (subscription) {
      toast.info("Visit your subscription settings to change your plan");
      window.location.href = "/settings/subscription";
      return;
    }

    // TODO: Integrate with payment provider
    toast.info("Payment integration coming soon! You'll enter card details here.");
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <section className="py-20">
          <div className="container">
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Transparent Pricing. No Surprises.
              </h1>
              <p className="text-lg text-muted-foreground">
                Choose the plan that fits your sales pipeline
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto mb-16">
              {/* Starter - Free Trial then $9.99 */}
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
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => handleStartTrial('starter')}
                  >
                    Start Free Trial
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
                  <Button 
                    className="w-full"
                    onClick={() => handleStartTrial('professional')}
                  >
                    Start 14-Day Trial
                  </Button>
                </CardContent>
              </Card>

              {/* Business - $799 */}
              <Card>
                <CardHeader>
                  <CardTitle>Business</CardTitle>
                  <CardDescription>For small sales teams</CardDescription>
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
                      <span className="text-sm">CRM integration</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Up to 5 users</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Team collaboration</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Dedicated account manager</span>
                    </li>
                  </ul>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => toast.info("Contact sales@anaxa.au for Business plan")}
                  >
                    Contact Sales
                  </Button>
                </CardContent>
              </Card>

              {/* Enterprise - Custom */}
              <Card>
                <CardHeader>
                  <CardTitle>Enterprise</CardTitle>
                  <CardDescription>For large organizations</CardDescription>
                  <div className="mt-4">
                    <span className="text-4xl font-bold">Custom</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">5+ users</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Full API access</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">Custom integrations</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">White-label options</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-sm">SLA guarantees</span>
                    </li>
                  </ul>
                  <Button 
                    variant="outline" 
                    className="w-full"
                    onClick={() => toast.info("Contact sales@anaxa.au for Enterprise plan")}
                  >
                    Contact Sales
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Feature Comparison Table */}
            <div className="max-w-5xl mx-auto mt-16">
              <h2 className="text-3xl font-bold text-center mb-8">Compare Plans</h2>
              <Card>
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="border-b">
                        <tr>
                          <th className="text-left p-4 font-semibold">Feature</th>
                          <th className="text-center p-4 font-semibold">Starter</th>
                          <th className="text-center p-4 font-semibold bg-primary/5">Professional</th>
                          <th className="text-center p-4 font-semibold">Business</th>
                          <th className="text-center p-4 font-semibold">Enterprise</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b">
                          <td className="p-4">Leads per month</td>
                          <td className="text-center p-4">10</td>
                          <td className="text-center p-4 bg-primary/5 font-semibold">200</td>
                          <td className="text-center p-4 font-semibold">Unlimited</td>
                          <td className="text-center p-4 font-semibold">Unlimited</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-4">AI Scoring</td>
                          <td className="text-center p-4">Basic</td>
                          <td className="text-center p-4 bg-primary/5 font-semibold">Advanced</td>
                          <td className="text-center p-4 font-semibold">Advanced</td>
                          <td className="text-center p-4 font-semibold">Advanced</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-4">Contact Intelligence</td>
                          <td className="text-center p-4">—</td>
                          <td className="text-center p-4 bg-primary/5">
                            <Check className="w-5 h-5 text-primary mx-auto" />
                          </td>
                          <td className="text-center p-4">
                            <Check className="w-5 h-5 text-primary mx-auto" />
                          </td>
                          <td className="text-center p-4">
                            <Check className="w-5 h-5 text-primary mx-auto" />
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-4">CRM Integration</td>
                          <td className="text-center p-4">—</td>
                          <td className="text-center p-4 bg-primary/5">—</td>
                          <td className="text-center p-4">
                            <Check className="w-5 h-5 text-primary mx-auto" />
                          </td>
                          <td className="text-center p-4">
                            <Check className="w-5 h-5 text-primary mx-auto" />
                          </td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-4">Team Users</td>
                          <td className="text-center p-4">1</td>
                          <td className="text-center p-4 bg-primary/5 font-semibold">1</td>
                          <td className="text-center p-4 font-semibold">Up to 5</td>
                          <td className="text-center p-4 font-semibold">5+</td>
                        </tr>
                        <tr className="border-b">
                          <td className="p-4">API Access</td>
                          <td className="text-center p-4">—</td>
                          <td className="text-center p-4 bg-primary/5">—</td>
                          <td className="text-center p-4">—</td>
                          <td className="text-center p-4">
                            <Check className="w-5 h-5 text-primary mx-auto" />
                          </td>
                        </tr>

                        <tr>
                          <td className="p-4">Support</td>
                          <td className="text-center p-4">Email</td>
                          <td className="text-center p-4 bg-primary/5 font-semibold">Priority</td>
                          <td className="text-center p-4 font-semibold">Dedicated Manager</td>
                          <td className="text-center p-4 font-semibold">24/7 + SLA</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* FAQ Section */}
            <div className="max-w-3xl mx-auto mt-16">
              <h2 className="text-3xl font-bold text-center mb-8">Frequently Asked Questions</h2>
              <div className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">How does the free trial work?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Start with full access to your chosen plan. We'll collect your payment details upfront, 
                      but you won't be charged until after your trial period ends (2 weeks for Starter, 14 days for Professional). 
                      Cancel anytime during the trial with no charge.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Can I upgrade or downgrade later?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      Yes! You can change your plan anytime from your subscription settings. 
                      Upgrades take effect immediately, and downgrades apply at the start of your next billing cycle.
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">What happens if I reach my lead limit?</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">
                      You can still browse all projects, but you won't be able to reveal new contact details 
                      until your monthly limit resets or you upgrade to a higher plan. Your limit resets on the 
                      same day each month as your billing date.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            <p className="text-center text-sm text-muted-foreground mt-12">
              All plans include access to WA project intelligence
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
