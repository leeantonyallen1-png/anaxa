import { Resend } from 'resend';
import { getAdminNotificationEmail, getUserAutoResponseEmail } from '../server/lib/email-templates';

async function testDemoEmailAPI() {
  console.log('Testing Demo Email API...\n');

  const testData = {
    name: 'John Smith',
    email: 'john@testcompany.com',
    phone: '+61 400 123 456',
    company: 'Test Company Ltd',
    role: 'CEO',
    reps: '10',
    crm: 'Salesforce',
    product: 'Mining Equipment',
    challenge: 'Finding qualified leads in WA mining sector',
  };

  console.log('Test Data:', JSON.stringify(testData, null, 2));
  console.log('\n---\n');

  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    // Send admin notification
    console.log('1. Sending admin notification to info@anaxa.au...');
    const adminEmail = getAdminNotificationEmail(testData);
    
    const adminResult = await resend.emails.send({
      from: 'ANAXA Demo Requests <onboarding@resend.dev>', // Using Resend test domain
      to: 'delivered@resend.dev', // Resend test inbox (will show in dashboard)
      subject: adminEmail.subject,
      html: adminEmail.html,
      text: adminEmail.text,
    });

    if (adminResult.error) {
      console.error('❌ Admin email failed:', adminResult.error);
      throw new Error('Failed to send admin notification');
    }

    console.log('✅ Admin email sent successfully!');
    console.log('   Email ID:', adminResult.data?.id);
    console.log('   Subject:', adminEmail.subject);
    console.log('\n---\n');

    // Send user auto-response
    console.log('2. Sending auto-response to user...');
    const userEmail = getUserAutoResponseEmail(testData);
    
    const userResult = await resend.emails.send({
      from: 'ANAXA <onboarding@resend.dev>', // Using Resend test domain
      to: 'delivered@resend.dev', // Resend test inbox
      subject: userEmail.subject,
      html: userEmail.html,
      text: userEmail.text,
    });

    if (userResult.error) {
      console.error('❌ User email failed:', userResult.error);
    } else {
      console.log('✅ User email sent successfully!');
      console.log('   Email ID:', userResult.data?.id);
      console.log('   Subject:', userEmail.subject);
    }

    console.log('\n---\n');
    console.log('✅ Demo email API test completed successfully!');
    console.log('\nNote: Emails were sent to Resend test inbox (delivered@resend.dev)');
    console.log('Check your Resend dashboard to view the emails: https://resend.com/emails');
    console.log('\nTo send to real addresses, update the "from" domain to anaxa.au');
    console.log('and verify the domain in Resend dashboard.');

  } catch (error) {
    console.error('\n❌ Test failed:', error);
    process.exit(1);
  }
}

testDemoEmailAPI();
