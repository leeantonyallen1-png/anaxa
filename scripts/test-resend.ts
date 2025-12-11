import { Resend } from 'resend';

async function testResend() {
  console.log('Testing Resend API...');
  console.log('API Key:', process.env.RESEND_API_KEY?.substring(0, 10) + '...');

  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    const result = await resend.emails.send({
      from: 'ANAXA Test <onboarding@resend.dev>',
      to: 'delivered@resend.dev',
      subject: 'ANAXA Demo Email Test',
      html: '<p>This is a test email from ANAXA demo functionality</p>',
    });

    console.log('\n✅ Success!');
    console.log('Result:', JSON.stringify(result, null, 2));
  } catch (error) {
    console.error('\n❌ Error:');
    console.error(error);
  }
}

testResend();
