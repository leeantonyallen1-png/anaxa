import { useState } from 'react';
import { useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Check, AlertCircle, Loader2 } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { APP_LOGO, APP_TITLE } from '@/const';
import { Link } from 'wouter';
import SEO from '@/components/SEO';

export default function Signup() {
  const [, setLocation] = useLocation();
  
  // Read tier from URL query parameter
  const urlParams = new URLSearchParams(window.location.search);
  const tierParam = urlParams.get('tier');
  const initialTier = (tierParam === 'professional' ? 'professional' : 'starter') as 'starter' | 'professional';
  
  const [selectedTier, setSelectedTier] = useState<'starter' | 'professional'>(initialTier);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const signupMutation = trpc.user.signup.useMutation({
    onSuccess: () => {
      setLocation('/dashboard');
    },
    onError: (error: any) => {
      setErrors({ submit: error.message });
    },
  });

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    signupMutation.mutate({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      tier: selectedTier,
    });
  };

  const tierDetails = {
    starter: {
      name: 'Starter',
      price: '$9.99',
      period: 'month',
      trial: '2 weeks',
      features: [
        '10 contact reveals per month',
        'Browse unlimited projects',
        'Basic AI scoring (Hot/Warm)',
        'Email templates',
        'Weekly digest',
      ],
    },
    professional: {
      name: 'Professional',
      price: '$79',
      period: 'month',
      trial: '14 days',
      features: [
        '200 contact reveals per month',
        'Browse unlimited projects',
        'Advanced AI scoring with breakdown',
        'Contact intelligence',
        'Custom segments',
        'Priority support',
      ],
    },
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <SEO
        title="Sign Up - Anaxa"
        description="Create your Anaxa account and start accessing project intelligence"
      />
      
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-2 cursor-pointer">
              <img src={APP_LOGO} alt={APP_TITLE} className="h-8 w-8" />
              <span className="font-semibold text-lg">{APP_TITLE}</span>
            </div>
          </Link>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Already have an account?</span>
            <Button variant="outline" asChild>
              <Link href="/login">Log In</Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="container py-12">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-3">Start Your Free Trial</h1>
            <p className="text-lg text-muted-foreground">
              No credit card required. Cancel anytime.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Tier Selection */}
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold mb-4">Choose Your Plan</h2>
                <RadioGroup value={selectedTier} onValueChange={(value) => setSelectedTier(value as 'starter' | 'professional')}>
                  <div className="space-y-4">
                    {/* Starter Plan */}
                    <Card className={`cursor-pointer transition-all ${selectedTier === 'starter' ? 'border-primary ring-2 ring-primary' : ''}`}>
                      <CardHeader className="pb-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <RadioGroupItem value="starter" id="starter" />
                              <Label htmlFor="starter" className="text-lg font-semibold cursor-pointer">
                                Starter
                              </Label>
                            </div>
                            <CardDescription>For individual sales reps</CardDescription>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold">{tierDetails.starter.price}</div>
                            <div className="text-sm text-muted-foreground">/{tierDetails.starter.period}</div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="mb-3">
                          <div className="inline-block bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium">
                            {tierDetails.starter.trial} free trial
                          </div>
                        </div>
                        <ul className="space-y-2">
                          {tierDetails.starter.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm">
                              <Check className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>

                    {/* Professional Plan */}
                    <Card className={`cursor-pointer transition-all ${selectedTier === 'professional' ? 'border-primary ring-2 ring-primary' : ''}`}>
                      <CardHeader className="pb-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-3 mb-2">
                              <RadioGroupItem value="professional" id="professional" />
                              <Label htmlFor="professional" className="text-lg font-semibold cursor-pointer">
                                Professional
                              </Label>
                            </div>
                            <CardDescription>For solo sales professionals</CardDescription>
                          </div>
                          <div className="text-right">
                            <div className="text-2xl font-bold">{tierDetails.professional.price}</div>
                            <div className="text-sm text-muted-foreground">/{tierDetails.professional.period}</div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <div className="mb-3">
                          <div className="inline-block bg-secondary/10 text-secondary px-3 py-1 rounded-full text-sm font-medium">
                            {tierDetails.professional.trial} free trial
                          </div>
                        </div>
                        <ul className="space-y-2">
                          {tierDetails.professional.features.map((feature, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm">
                              <Check className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>
                  </div>
                </RadioGroup>
              </div>
            </div>

            {/* Registration Form */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>Create Your Account</CardTitle>
                  <CardDescription>
                    Start your {tierDetails[selectedTier].trial} free trial of {tierDetails[selectedTier].name}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {errors.submit && (
                      <Alert variant="destructive">
                        <AlertCircle className="h-4 w-4" />
                        <AlertDescription>{errors.submit}</AlertDescription>
                      </Alert>
                    )}

                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="John Smith"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className={errors.name ? 'border-destructive' : ''}
                      />
                      {errors.name && (
                        <p className="text-sm text-destructive">{errors.name}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="john@company.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className={errors.email ? 'border-destructive' : ''}
                      />
                      {errors.email && (
                        <p className="text-sm text-destructive">{errors.email}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="password">Password</Label>
                      <Input
                        id="password"
                        type="password"
                        placeholder="At least 8 characters"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        className={errors.password ? 'border-destructive' : ''}
                      />
                      {errors.password && (
                        <p className="text-sm text-destructive">{errors.password}</p>
                      )}
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="confirmPassword">Confirm Password</Label>
                      <Input
                        id="confirmPassword"
                        type="password"
                        placeholder="Re-enter your password"
                        value={formData.confirmPassword}
                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                        className={errors.confirmPassword ? 'border-destructive' : ''}
                      />
                      {errors.confirmPassword && (
                        <p className="text-sm text-destructive">{errors.confirmPassword}</p>
                      )}
                    </div>

                    <div className="pt-2">
                      <Button
                        type="submit"
                        className="w-full"
                        size="lg"
                        disabled={signupMutation.isPending}
                      >
                        {signupMutation.isPending ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Creating Account...
                          </>
                        ) : (
                          `Start ${tierDetails[selectedTier].trial} Free Trial`
                        )}
                      </Button>
                    </div>

                    <p className="text-xs text-center text-muted-foreground pt-2">
                      By signing up, you agree to our{' '}
                      <Link href="/terms-of-service" className="underline hover:text-foreground">
                        Terms of Service
                      </Link>{' '}
                      and{' '}
                      <Link href="/privacy-policy" className="underline hover:text-foreground">
                        Privacy Policy
                      </Link>
                    </p>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
