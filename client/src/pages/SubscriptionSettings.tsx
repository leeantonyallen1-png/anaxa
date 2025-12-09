import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { Link, useLocation } from "wouter";
import { ArrowLeft, Check, CreditCard, Calendar } from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function SubscriptionSettings() {
  const { user, loading } = useAuth();
  const [, setLocation] = useLocation();
  const { data: subscription, isLoading } = trpc.subscription.getCurrent.useQuery();

  if (loading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    setLocation("/login");
    return null;
  }

  const handleUpgrade = () => {
    // TODO: Integrate with payment provider
    toast.info("Payment integration coming soon! You'll be redirected to checkout.");
  };

  const handleDowngrade = () => {
    // TODO: Implement downgrade logic
    toast.info("Downgrade will take effect at the end of your current billing cycle.");
  };

  const handleCancelSubscription = () => {
    // TODO: Implement cancellation logic
    toast.success("Subscription cancelled. You'll have access until the end of your billing period.");
  };

  const handleUpdatePaymentMethod = () => {
    // TODO: Integrate with payment provider
    toast.info("Payment integration coming soon! You'll update your card details here.");
  };

  const formatDate = (date: Date | string | null) => {
    if (!date) return "N/A";
    return new Date(date).toLocaleDateString("en-AU", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const isStarter = subscription?.tier === 'starter';
  const isProfessional = subscription?.tier === 'professional';

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b">
        <nav className="container flex items-center h-16">
          <Button variant="ghost" asChild>
            <Link href="/dashboard">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back to Dashboard
            </Link>
          </Button>
        </nav>
      </header>

      {/* Main Content */}
      <main className="container py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Subscription Settings</h1>
          <p className="text-muted-foreground">
            Manage your plan, billing, and payment methods
          </p>
        </div>

        {/* Current Plan */}
        <Card className="mb-6">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Current Plan</CardTitle>
                <CardDescription>Your subscription details and usage</CardDescription>
              </div>
              <Badge variant="default" className="capitalize text-lg px-4 py-2">
                {subscription?.tier || 'starter'}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Monthly Price</p>
                <p className="text-2xl font-bold">
                  {isStarter ? '$9.99' : isProfessional ? '$79' : 'N/A'}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Leads This Month</p>
                <p className="text-2xl font-bold">
                  {subscription?.leadViewsThisMonth || 0} / {subscription?.projectLimit || 10}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">Status</p>
                <Badge variant={subscription?.status === 'active' ? 'default' : 'secondary'} className="text-sm">
                  {subscription?.status || 'Unknown'}
                </Badge>
              </div>
            </div>

            <div className="border-t pt-6">
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="h-4 w-4 text-muted-foreground" />
                <p className="text-sm font-medium">Billing Information</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Next billing date:</span>
                  <span className="ml-2 font-medium">{formatDate(subscription?.endDate || null)}</span>
                </div>
                <div>
                  <span className="text-muted-foreground">Subscription started:</span>
                  <span className="ml-2 font-medium">{formatDate(subscription?.startDate || null)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Plan Comparison */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Change Plan</CardTitle>
            <CardDescription>Upgrade or downgrade your subscription</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              {/* Starter Plan */}
              <Card className={isStarter ? 'border-primary' : ''}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">Starter</CardTitle>
                    {isStarter && <Badge>Current Plan</Badge>}
                  </div>
                  <div className="mt-2">
                    <span className="text-3xl font-bold">$9.99</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary" />
                      10 leads/month
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary" />
                      Basic AI scoring
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary" />
                      Email templates
                    </li>
                  </ul>
                  {!isStarter && (
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="outline" className="w-full">
                          Downgrade to Starter
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Downgrade to Starter?</AlertDialogTitle>
                          <AlertDialogDescription>
                            Your plan will change to Starter at the end of your current billing cycle. 
                            You'll lose access to Professional features like advanced AI scoring and custom segments.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={handleDowngrade}>
                            Confirm Downgrade
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  )}
                </CardContent>
              </Card>

              {/* Professional Plan */}
              <Card className={isProfessional ? 'border-primary' : ''}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl">Professional</CardTitle>
                    {isProfessional && <Badge>Current Plan</Badge>}
                  </div>
                  <div className="mt-2">
                    <span className="text-3xl font-bold">$79</span>
                    <span className="text-muted-foreground">/month</span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary" />
                      200 leads/month
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary" />
                      Advanced AI scoring
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary" />
                      Contact intelligence
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary" />
                      Custom segments
                    </li>
                    <li className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-primary" />
                      Priority support
                    </li>
                  </ul>
                  {!isProfessional && (
                    <Button className="w-full" onClick={handleUpgrade}>
                      Upgrade to Professional
                    </Button>
                  )}
                </CardContent>
              </Card>
            </div>
          </CardContent>
        </Card>

        {/* Payment Method */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Payment Method</CardTitle>
            <CardDescription>Manage your payment information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-3">
                <CreditCard className="h-5 w-5 text-muted-foreground" />
                <div>
                  <p className="font-medium">•••• •••• •••• 4242</p>
                  <p className="text-sm text-muted-foreground">Expires 12/2025</p>
                </div>
              </div>
              <Button variant="outline" size="sm" onClick={handleUpdatePaymentMethod}>
                Update
              </Button>
            </div>
            <p className="text-xs text-muted-foreground">
              Your payment information is securely stored and processed by our payment provider.
            </p>
          </CardContent>
        </Card>

        {/* Cancel Subscription */}
        <Card>
          <CardHeader>
            <CardTitle className="text-destructive">Danger Zone</CardTitle>
            <CardDescription>Permanently cancel your subscription</CardDescription>
          </CardHeader>
          <CardContent>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive">Cancel Subscription</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                  <AlertDialogDescription>
                    This will cancel your subscription. You'll continue to have access until the end of your current billing period, 
                    but you won't be charged again. You can resubscribe anytime.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Keep Subscription</AlertDialogCancel>
                  <AlertDialogAction onClick={handleCancelSubscription} className="bg-destructive text-destructive-foreground">
                    Yes, Cancel Subscription
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
