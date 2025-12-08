import mysql from 'mysql2/promise';

const DATABASE_URL = process.env.DATABASE_URL;

if (!DATABASE_URL) {
  console.error('DATABASE_URL environment variable is not set');
  process.exit(1);
}

async function seedTemplates() {
  console.log('[SEED-TEMPLATES] Connecting to database...');
  
  const connection = await mysql.createConnection(DATABASE_URL);

  console.log('[SEED-TEMPLATES] Clearing existing templates...');
  await connection.execute('DELETE FROM emailTemplates');

  console.log('[SEED-TEMPLATES] Creating email templates...');
  
  const templates = [
    {
      name: 'Initial Introduction - Mining Project',
      category: 'introduction',
      subject: 'Re: {{PROJECT_NAME}} - {{YOUR_COMPANY}} Services',
      body: `Hi {{CONTACT_NAME}},

I noticed {{CONTRACTOR}} is moving forward with {{PROJECT_NAME}} in {{LOCATION}}. Congratulations on the project approval!

My name is {{YOUR_NAME}} from {{YOUR_COMPANY}}, and we specialize in {{YOUR_SERVICE}} for mining operations across Western Australia.

Given the scope of this project ({{PROJECT_VALUE}}), I thought it would be valuable to connect and explore how we can support your team during the {{PROJECT_PHASE}} phase.

Would you be open to a brief 15-minute call next week to discuss your current needs?

Best regards,
{{YOUR_NAME}}
{{YOUR_TITLE}}
{{YOUR_COMPANY}}
{{YOUR_PHONE}}`,
      description: 'Professional introduction for mining projects with project-specific details',
    },
    {
      name: 'Initial Introduction - Construction Project',
      category: 'introduction',
      subject: 'Supporting {{PROJECT_NAME}} - {{YOUR_COMPANY}}',
      body: `Hi {{CONTACT_NAME}},

I came across the {{PROJECT_NAME}} project in {{LOCATION}} and wanted to reach out.

We're {{YOUR_COMPANY}}, and we've been providing {{YOUR_SERVICE}} for major construction projects across WA for the past {{YEARS_EXPERIENCE}} years.

With your project entering the {{PROJECT_PHASE}} phase, I believe we could add significant value to your team. We've recently completed similar work on {{SIMILAR_PROJECT}}.

Are you available for a quick call this week to discuss how we can support {{CONTRACTOR}} on this project?

Looking forward to connecting,
{{YOUR_NAME}}
{{YOUR_TITLE}}
{{YOUR_COMPANY}}`,
      description: 'Tailored introduction for construction and infrastructure projects',
    },
    {
      name: 'Initial Introduction - Energy Project',
      category: 'introduction',
      subject: 'Re: {{PROJECT_NAME}} - Specialized {{YOUR_SERVICE}}',
      body: `Hi {{CONTACT_NAME}},

I hope this email finds you well. I'm reaching out regarding {{PROJECT_NAME}} in {{LOCATION}}.

{{YOUR_COMPANY}} has extensive experience in {{YOUR_SERVICE}} for energy projects, and we've been following the progress of your {{PROJECT_VALUE}} development with great interest.

Given the technical requirements of LNG/renewable energy projects, I'd love to share how we've helped similar operators optimize their {{PROJECT_PHASE}} phase operations.

Would you be open to a brief conversation to explore potential collaboration?

Best regards,
{{YOUR_NAME}}
{{YOUR_COMPANY}}
{{YOUR_EMAIL}} | {{YOUR_PHONE}}`,
      description: 'Specialized template for energy sector projects (LNG, renewables)',
    },
    {
      name: 'Follow-Up After Initial Contact',
      category: 'follow_up',
      subject: 'Following up - {{PROJECT_NAME}}',
      body: `Hi {{CONTACT_NAME}},

I wanted to follow up on my previous email regarding {{PROJECT_NAME}}.

I understand you're likely busy with the {{PROJECT_PHASE}} phase, but I believe {{YOUR_COMPANY}} could provide valuable support to {{CONTRACTOR}} on this project.

Specifically, we can help with:
• {{SERVICE_1}}
• {{SERVICE_2}}
• {{SERVICE_3}}

Would you have 10 minutes this week for a quick call? I'm happy to work around your schedule.

Thanks for your consideration,
{{YOUR_NAME}}
{{YOUR_COMPANY}}`,
      description: 'Gentle follow-up template with clear value proposition',
    },
    {
      name: 'Proposal Submission',
      category: 'proposal',
      subject: 'Proposal for {{PROJECT_NAME}} - {{YOUR_COMPANY}}',
      body: `Hi {{CONTACT_NAME}},

Thank you for the opportunity to submit a proposal for {{PROJECT_NAME}}.

Please find attached our detailed proposal for {{YOUR_SERVICE}} services. Key highlights include:

• Competitive pricing: {{PROPOSAL_VALUE}}
• Timeline: {{PROPOSAL_TIMELINE}}
• Local WA team with {{YEARS_EXPERIENCE}}+ years experience
• Recent similar projects: {{SIMILAR_PROJECTS}}

We're confident we can deliver exceptional value to {{CONTRACTOR}} and would welcome the opportunity to discuss our proposal in detail.

Are you available for a call this week to address any questions?

Best regards,
{{YOUR_NAME}}
{{YOUR_TITLE}}
{{YOUR_COMPANY}}
{{YOUR_EMAIL}} | {{YOUR_PHONE}}`,
      description: 'Professional proposal submission with key highlights',
    },
    {
      name: 'General Inquiry',
      category: 'general',
      subject: 'Inquiry - {{PROJECT_NAME}}',
      body: `Hi {{CONTACT_NAME}},

I'm reaching out regarding {{PROJECT_NAME}} in {{LOCATION}}.

{{YOUR_COMPANY}} provides {{YOUR_SERVICE}} and we're interested in learning more about potential opportunities to support {{CONTRACTOR}} on this project.

Could you please direct me to the appropriate person to discuss {{YOUR_SERVICE}} requirements?

Thank you for your time,
{{YOUR_NAME}}
{{YOUR_COMPANY}}
{{YOUR_EMAIL}}`,
      description: 'Simple general inquiry template for initial contact',
    },
  ];

  for (const template of templates) {
    await connection.execute(
      `INSERT INTO emailTemplates (name, category, subject, body, description)
       VALUES (?, ?, ?, ?, ?)`,
      [
        template.name,
        template.category,
        template.subject,
        template.body,
        template.description,
      ]
    );
  }

  console.log(`[SEED-TEMPLATES] Created ${templates.length} email templates`);

  await connection.end();

  console.log('[SEED-TEMPLATES] ✓ Email templates seeded successfully!');
}

seedTemplates().catch((error) => {
  console.error('[SEED-TEMPLATES] Error:', error);
  process.exit(1);
});
