import { Resend } from 'resend';
import { getAdminNotificationEmail } from '../server/lib/email-templates';

const resend = new Resend(process.env.RESEND_API_KEY);

const testData = {
  name: 'Test User',
  email: 'test@example.com',
  company: 'Test Co',
  role: 'Manager',
};

async function testEmail() {
  console.log('Testing demo email sending...');
  console.log('API Key:', process.env.RESEND_API_KEY?.substring(0, 10) + '...');
  
  const adminEmail = getAdminNotificationEmail(testData);
  console.log('\nEmail subject:', adminEmail.subject);
  console.log('Email HTML length:', adminEmail.html.length);
  console.log('Email text length:', adminEmail.text.length);
  
  console.log('\nSending email...');
  const result = await resend.emails.send({
    from: 'ANAXA Demo Requests <onboarding@resend.dev>',
    to: 'info@anaxa.au',
    subject: adminEmail.subject,
    html: adminEmail.html,
    text: adminEmail.text,
  });
  
  console.log('\nResult:', JSON.stringify(result, null, 2));
  
  if (result.error) {
    console.error('\n❌ Error occurred!');
    console.error('Error details:', result.error);
  } else {
    console.log('\n✅ Email sent successfully!');
    console.log('Email ID:', result.data?.id);
  }
}

testEmail().catch(console.error);
