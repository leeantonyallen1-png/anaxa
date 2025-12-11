import Footer from '@/components/Footer';
import Header from '@/components/Header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useState } from 'react';
import { toast } from 'sonner';
import { trpc } from '@/lib/trpc';

export default function Demo() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    role: '',
    reps: '',
    crm: '',
    product: '',
    challenge: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const submitDemoRequest = trpc.demo.submitRequest.useMutation();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log('[Demo Form] Submit clicked', formData);
    setIsSubmitting(true);

    try {
      console.log('[Demo Form] Calling mutation...');
      const result = await submitDemoRequest.mutateAsync(formData);
      console.log('[Demo Form] Mutation result:', result);
      toast.success('Demo request submitted! Check your email for confirmation. We\'ll be in touch within 24 hours.');
      // Reset form
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        role: '',
        reps: '',
        crm: '',
        product: '',
        challenge: '',
      });
    } catch (error) {
      console.error('[Demo Form] Error:', error);
      toast.error(error instanceof Error ? error.message : 'Failed to submit demo request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-20">
        <div className="container max-w-2xl">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Book a Demo</h1>
            <p className="text-lg text-muted-foreground">
              See how ANAXA can transform your lead generation process
            </p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Request a Personalized Demo</CardTitle>
              <CardDescription>
                Fill out the form below and we'll schedule a demo tailored to your needs
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name *</Label>
                    <Input
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company">Company Name *</Label>
                    <Input
                      id="company"
                      required
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="role">Role/Title *</Label>
                    <Input
                      id="role"
                      required
                      value={formData.role}
                      onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reps">Number of Sales Reps</Label>
                    <Input
                      id="reps"
                      type="number"
                      value={formData.reps}
                      onChange={(e) => setFormData({ ...formData, reps: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="crm">Current CRM</Label>
                    <Input
                      id="crm"
                      placeholder="e.g., Salesforce, SAP, HubSpot"
                      value={formData.crm}
                      onChange={(e) => setFormData({ ...formData, crm: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="product">Primary Product/Service</Label>
                    <Input
                      id="product"
                      value={formData.product}
                      onChange={(e) => setFormData({ ...formData, product: e.target.value })}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="challenge">What's your biggest challenge with lead generation?</Label>
                  <Textarea
                    id="challenge"
                    rows={4}
                    value={formData.challenge}
                    onChange={(e) => setFormData({ ...formData, challenge: e.target.value })}
                  />
                </div>

                <Button type="submit" className="w-full" size="lg" disabled={isSubmitting}>
                  {isSubmitting ? 'Submitting...' : 'Request Demo'}
                </Button>
              </form>

              <p className="text-sm text-muted-foreground text-center mt-6">
                We'll contact you within 24 hours to schedule your personalized demo
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
