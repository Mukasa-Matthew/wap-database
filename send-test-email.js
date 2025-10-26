require('dotenv').config();
const { sendWelcomeEmail } = require('./utils/emailService');

async function testEmail() {
  console.log('📧 Testing welcome email...');
  console.log('Sending to: matthewmukasa0@gmail.com');
  
  const result = await sendWelcomeEmail('matthewmukasa0@gmail.com', 'Matthew');
  
  if (result.success) {
    console.log('✅ Email sent successfully!');
    console.log('Message ID:', result.messageId);
  } else {
    console.log('❌ Failed to send email:', result.error);
  }
}

testEmail();

