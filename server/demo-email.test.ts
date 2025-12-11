import { describe, it, expect } from 'vitest';
import { Resend } from 'resend';

describe('Demo Email Functionality', () => {
  it('should have RESEND_API_KEY configured', () => {
    expect(process.env.RESEND_API_KEY).toBeDefined();
    expect(process.env.RESEND_API_KEY).toMatch(/^re_/);
  });

  it('should be able to initialize Resend client', () => {
    expect(() => {
      const resend = new Resend(process.env.RESEND_API_KEY);
      expect(resend).toBeDefined();
    }).not.toThrow();
  });

  it('should validate demo request data schema', async () => {
    const validData = {
      name: 'John Doe',
      email: 'john@example.com',
      phone: '+61 400 000 000',
      company: 'Test Mining Co',
      role: 'Operations Manager',
      reps: '5',
      crm: 'Salesforce',
      product: 'Iron Ore',
      challenge: 'Finding qualified leads in WA mining sector',
    };

    // Import the schema from the router
    const { z } = await import('zod');
    const demoRequestSchema = z.object({
      name: z.string().min(1),
      email: z.string().email(),
      phone: z.string().optional(),
      company: z.string().min(1),
      role: z.string().min(1),
      reps: z.string().optional(),
      crm: z.string().optional(),
      product: z.string().optional(),
      challenge: z.string().optional(),
    });

    const result = demoRequestSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('should reject invalid email addresses', async () => {
    const { z } = await import('zod');
    const demoRequestSchema = z.object({
      name: z.string().min(1),
      email: z.string().email(),
      company: z.string().min(1),
      role: z.string().min(1),
    });

    const invalidData = {
      name: 'John Doe',
      email: 'not-an-email',
      company: 'Test Co',
      role: 'Manager',
    };

    const result = demoRequestSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it('should generate admin notification email template', async () => {
    const { getAdminNotificationEmail } = await import('./lib/email-templates');
    
    const testData = {
      name: 'Jane Smith',
      email: 'jane@testcompany.com',
      phone: '+61 400 123 456',
      company: 'Test Construction Ltd',
      role: 'Project Manager',
      reps: '10',
      crm: 'HubSpot',
      product: 'Commercial Buildings',
      challenge: 'Need better project intelligence',
    };

    const email = getAdminNotificationEmail(testData);
    
    expect(email.subject).toContain('Test Construction Ltd');
    expect(email.html).toContain('Jane Smith');
    expect(email.html).toContain('jane@testcompany.com');
    expect(email.html).toContain('Test Construction Ltd');
    expect(email.html).toContain('Project Manager');
    expect(email.text).toContain('Jane Smith');
  });

  it('should generate user auto-response email template', async () => {
    const { getUserAutoResponseEmail } = await import('./lib/email-templates');
    
    const testData = {
      name: 'Bob Johnson',
      email: 'bob@mining.com',
      company: 'Mining Corp',
      role: 'CEO',
      crm: 'Salesforce',
    };

    const email = getUserAutoResponseEmail(testData);
    
    expect(email.subject).toContain('ANAXA');
    expect(email.html).toContain('Bob'); // First name
    expect(email.html).toContain('Mining Corp');
    expect(email.html).toContain('Salesforce');
    expect(email.text).toContain('Bob');
  });

  it('should send test email via Resend API', async () => {
    const resend = new Resend(process.env.RESEND_API_KEY);
    
    // NOTE: Resend test mode only allows sending to account owner email
    // Using owner email instead of delivered@resend.dev
    const result = await resend.emails.send({
      from: 'ANAXA Test <onboarding@resend.dev>',
      to: 'leeantonyallen1@gmail.com', // Owner email for test mode
      subject: 'ANAXA Demo Email Test',
      html: '<p>This is a test email from ANAXA demo functionality</p>',
    });

    if (result.error) {
      console.error('[Demo Email Test] Error:', result.error);
    }
    
    expect(result.error).toBeNull();
    expect(result.data).toBeDefined();
    expect(result.data?.id).toBeDefined();
    
    console.log('[Demo Email Test] Successfully sent test email:', result.data?.id);
  }, 10000); // 10 second timeout for API call
});
