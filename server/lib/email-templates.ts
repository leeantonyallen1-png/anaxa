/**
 * Email templates for demo requests
 */

export interface DemoRequestData {
  name: string;
  email: string;
  phone?: string;
  company: string;
  role: string;
  reps?: string;
  crm?: string;
  product?: string;
  challenge?: string;
}

/**
 * Admin notification email template
 * Sent to info@anaxa.au when someone requests a demo
 */
export function getAdminNotificationEmail(data: DemoRequestData) {
  return {
    subject: `New Demo Request from ${data.company}`,
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #0f172a; color: white; padding: 20px; text-align: center; border-radius: 8px 8px 0 0; }
            .content { background: #f8f9fa; padding: 30px; border-radius: 0 0 8px 8px; }
            .field { margin-bottom: 15px; }
            .label { font-weight: bold; color: #0f172a; }
            .value { margin-top: 5px; padding: 10px; background: white; border-radius: 4px; }
            .footer { margin-top: 20px; text-align: center; color: #666; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1 style="margin: 0;">🎯 New Demo Request</h1>
            </div>
            <div class="content">
              <p>A new demo request has been submitted:</p>
              
              <div class="field">
                <div class="label">Contact Person</div>
                <div class="value">${data.name}</div>
              </div>
              
              <div class="field">
                <div class="label">Email</div>
                <div class="value"><a href="mailto:${data.email}">${data.email}</a></div>
              </div>
              
              ${data.phone ? `
              <div class="field">
                <div class="label">Phone</div>
                <div class="value"><a href="tel:${data.phone}">${data.phone}</a></div>
              </div>
              ` : ''}
              
              <div class="field">
                <div class="label">Company</div>
                <div class="value">${data.company}</div>
              </div>
              
              <div class="field">
                <div class="label">Role/Title</div>
                <div class="value">${data.role}</div>
              </div>
              
              ${data.reps ? `
              <div class="field">
                <div class="label">Number of Sales Reps</div>
                <div class="value">${data.reps}</div>
              </div>
              ` : ''}
              
              ${data.crm ? `
              <div class="field">
                <div class="label">Current CRM</div>
                <div class="value">${data.crm}</div>
              </div>
              ` : ''}
              
              ${data.product ? `
              <div class="field">
                <div class="label">Primary Product/Service</div>
                <div class="value">${data.product}</div>
              </div>
              ` : ''}
              
              ${data.challenge ? `
              <div class="field">
                <div class="label">Biggest Challenge</div>
                <div class="value">${data.challenge}</div>
              </div>
              ` : ''}
              
              <div class="footer">
                <p>Submitted at ${new Date().toLocaleString('en-AU', { timeZone: 'Australia/Perth' })} (Perth time)</p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `,
    text: `
New Demo Request from ${data.company}

Contact Person: ${data.name}
Email: ${data.email}
${data.phone ? `Phone: ${data.phone}` : ''}
Company: ${data.company}
Role/Title: ${data.role}
${data.reps ? `Number of Sales Reps: ${data.reps}` : ''}
${data.crm ? `Current CRM: ${data.crm}` : ''}
${data.product ? `Primary Product/Service: ${data.product}` : ''}
${data.challenge ? `Biggest Challenge: ${data.challenge}` : ''}

Submitted at ${new Date().toLocaleString('en-AU', { timeZone: 'Australia/Perth' })} (Perth time)
    `.trim(),
  };
}

/**
 * User auto-response email template
 * Sent to the user who requested a demo
 */
export function getUserAutoResponseEmail(data: DemoRequestData) {
  return {
    subject: 'Thanks for requesting an ANAXA demo!',
    html: `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <style>
            body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
            .container { max-width: 600px; margin: 0 auto; padding: 20px; }
            .header { background: #0f172a; color: white; padding: 30px; text-align: center; border-radius: 8px 8px 0 0; }
            .logo { font-size: 32px; font-weight: bold; margin-bottom: 10px; }
            .content { background: #f8f9fa; padding: 30px; border-radius: 0 0 8px 8px; }
            .highlight { background: #e0f2fe; padding: 15px; border-left: 4px solid #0ea5e9; margin: 20px 0; border-radius: 4px; }
            .cta { text-align: center; margin: 30px 0; }
            .button { display: inline-block; background: #0ea5e9; color: white; padding: 12px 30px; text-decoration: none; border-radius: 6px; font-weight: bold; }
            .footer { margin-top: 30px; padding-top: 20px; border-top: 1px solid #ddd; text-align: center; color: #666; font-size: 14px; }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <div class="logo">ANAXA</div>
              <p style="margin: 0; font-size: 18px;">AI-Powered Project Intelligence</p>
            </div>
            <div class="content">
              <h2 style="color: #0f172a; margin-top: 0;">Hi ${data.name.split(' ')[0]},</h2>
              
              <p>Thank you for requesting a demo of ANAXA! We're excited to show you how our AI-powered platform can transform your lead generation process.</p>
              
              <div class="highlight">
                <strong>✅ Your demo request has been received</strong><br>
                Our team will review your information and reach out within 24 hours to schedule a personalized demo tailored to ${data.company}'s needs.
              </div>
              
              <p><strong>What to expect in your demo:</strong></p>
              <ul>
                <li>Live walkthrough of ANAXA's AI-powered project intelligence</li>
                <li>See how we identify and score high-value opportunities</li>
                <li>Discover verified contacts for key decision-makers</li>
                <li>Learn how to integrate with your ${data.crm || 'CRM'}</li>
                <li>Q&A session tailored to your specific challenges</li>
              </ul>
              
              <p>In the meantime, feel free to explore our resources:</p>
              <ul>
                <li><a href="https://anaxa.au/product">Product Overview</a></li>
                <li><a href="https://anaxa.au/pricing">Pricing Plans</a></li>
                <li><a href="https://anaxa.au/faq">Frequently Asked Questions</a></li>
              </ul>
              
              <div class="footer">
                <p><strong>Questions?</strong> Reply to this email or contact us at <a href="mailto:info@anaxa.au">info@anaxa.au</a></p>
                <p style="margin-top: 15px; color: #999; font-size: 12px;">
                  ANAXA - AI-Powered Project Intelligence for WA Mining, Construction & Energy<br>
                  © ${new Date().getFullYear()} ANAXA. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </body>
      </html>
    `,
    text: `
Hi ${data.name.split(' ')[0]},

Thank you for requesting a demo of ANAXA! We're excited to show you how our AI-powered platform can transform your lead generation process.

✅ Your demo request has been received

Our team will review your information and reach out within 24 hours to schedule a personalized demo tailored to ${data.company}'s needs.

What to expect in your demo:
• Live walkthrough of ANAXA's AI-powered project intelligence
• See how we identify and score high-value opportunities
• Discover verified contacts for key decision-makers
• Learn how to integrate with your ${data.crm || 'CRM'}
• Q&A session tailored to your specific challenges

In the meantime, feel free to explore our resources:
• Product Overview: https://anaxa.au/product
• Pricing Plans: https://anaxa.au/pricing
• Frequently Asked Questions: https://anaxa.au/faq

Questions? Reply to this email or contact us at info@anaxa.au

---
ANAXA - AI-Powered Project Intelligence for WA Mining, Construction & Energy
© ${new Date().getFullYear()} ANAXA. All rights reserved.
    `.trim(),
  };
}
