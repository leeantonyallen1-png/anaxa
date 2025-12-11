import { z } from 'zod';
import { publicProcedure, router } from '../_core/trpc';
import { Resend } from 'resend';
import { getAdminNotificationEmail, getUserAutoResponseEmail } from '../lib/email-templates';

const resend = new Resend(process.env.RESEND_API_KEY);

const demoRequestSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  email: z.string().email('Invalid email address'),
  phone: z.string().optional(),
  company: z.string().min(1, 'Company name is required'),
  role: z.string().min(1, 'Role is required'),
  reps: z.string().optional(),
  crm: z.string().optional(),
  product: z.string().optional(),
  challenge: z.string().optional(),
});

export const demoRouter = router({
  /**
   * Submit a demo request
   * Sends notification to info@anaxa.au and auto-response to user
   */
  submitRequest: publicProcedure
    .input(demoRequestSchema)
    .mutation(async ({ input }) => {
      try {
        // Prepare email templates
        const adminEmail = getAdminNotificationEmail(input);
        const userEmail = getUserAutoResponseEmail(input);

        // Send admin notification
        // NOTE: Resend test mode only allows sending to account owner email
        // To send to info@anaxa.au: Verify anaxa.au domain in Resend dashboard → Update 'from' and 'to' addresses
        const recipientEmail = 'leeantonyallen1@gmail.com'; // Owner email for test mode
        const adminResult = await resend.emails.send({
          from: 'ANAXA Demo Requests <onboarding@resend.dev>',
          to: recipientEmail,
          subject: `[Demo Request] ${adminEmail.subject}`,
          html: adminEmail.html,
          text: adminEmail.text,
        });

        if (adminResult.error) {
          console.error('[Demo Request] Failed to send admin notification:', adminResult.error);
          throw new Error('Failed to send admin notification');
        }

        // Send auto-response to user
        const userResult = await resend.emails.send({
          from: 'ANAXA <onboarding@resend.dev>', // Using Resend test domain
          to: input.email,
          subject: userEmail.subject,
          html: userEmail.html,
          text: userEmail.text,
        });

        if (userResult.error) {
          console.error('[Demo Request] Failed to send user auto-response:', userResult.error);
          // Don't throw error here - admin notification already sent
        }

        console.log('[Demo Request] Successfully sent emails:', {
          adminEmailId: adminResult.data?.id,
          userEmailId: userResult.data?.id,
          company: input.company,
          email: input.email,
        });

        return {
          success: true,
          message: 'Demo request submitted successfully',
        };
      } catch (error) {
        console.error('[Demo Request] Error:', error);
        throw new Error('Failed to submit demo request. Please try again or contact info@anaxa.au directly.');
      }
    }),
});
