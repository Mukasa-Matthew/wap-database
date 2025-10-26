const nodemailer = require('nodemailer');

// Create transporter
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: process.env.SMTP_PORT || 587,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

// Send welcome email
async function sendWelcomeEmail(userEmail, username) {
  try {
    const mailOptions = {
      from: `"SSAAS Team" <${process.env.SMTP_USER}>`,
      to: userEmail,
      subject: 'Welcome to SSAAS - Your Cloud Storage Platform! 🎉',
      html: `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <style>
            body {
              font-family: Arial, sans-serif;
              line-height: 1.6;
              color: #333;
              max-width: 600px;
              margin: 0 auto;
              padding: 20px;
              background-color: #f4f4f4;
            }
            .container {
              background-color: white;
              padding: 30px;
              border-radius: 10px;
              box-shadow: 0 0 10px rgba(0,0,0,0.1);
            }
            .header {
              background: linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%);
              color: white;
              padding: 30px;
              border-radius: 10px 10px 0 0;
              text-align: center;
              margin: -30px -30px 30px -30px;
            }
            .header h1 {
              margin: 0;
              font-size: 28px;
            }
            .content {
              padding: 20px 0;
            }
            .greeting {
              font-size: 18px;
              margin-bottom: 20px;
            }
            .section {
              margin: 25px 0;
              padding: 20px;
              background-color: #f9f9f9;
              border-left: 4px solid #6366F1;
            }
            .section h2 {
              color: #6366F1;
              margin-top: 0;
            }
            .features {
              list-style: none;
              padding: 0;
            }
            .features li {
              padding: 10px;
              background-color: white;
              margin: 10px 0;
              border-radius: 5px;
              box-shadow: 0 2px 5px rgba(0,0,0,0.1);
            }
            .features li:before {
              content: "✅ ";
              color: #6366F1;
              font-weight: bold;
            }
            .security-tips {
              background-color: #fff3cd;
              border-left-color: #ffc107;
            }
            .security-tips h2 {
              color: #856404;
            }
            .btn {
              display: inline-block;
              padding: 12px 30px;
              background: linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%);
              color: white !important;
              text-decoration: none;
              border-radius: 5px;
              margin: 20px 0;
              font-weight: bold;
            }
            .footer {
              margin-top: 30px;
              padding-top: 20px;
              border-top: 1px solid #ddd;
              text-align: center;
              color: #666;
              font-size: 14px;
            }
            .highlight {
              color: #6366F1;
              font-weight: bold;
            }
          </style>
        </head>
        <body>
          <div class="container">
            <div class="header">
              <h1>🎉 Welcome to SSAAS!</h1>
              <p>Your Cloud Storage Platform</p>
            </div>
            
            <div class="content">
              <div class="greeting">
                <p>Hello <strong>${username}</strong>,</p>
                <p>Thank you for joining SSAAS! We're thrilled to have you on board. 🤗</p>
              </div>

              <div class="section">
                <h2>🚀 Getting Started</h2>
                <p>SSAAS is your personal cloud storage platform. Here's what you can do:</p>
                <ul class="features">
                  <li><strong>Upload Files:</strong> Store documents, images, videos, and more - files of any size!</li>
                  <li><strong>Secure Storage:</strong> All your files are encrypted and safely stored in the cloud</li>
                  <li><strong>Access Anywhere:</strong> Access your files from any device, anytime, anywhere</li>
                  <li><strong>Organize Easily:</strong> Keep your files organized with folders and categories</li>
                  <li><strong>Share Safely:</strong> Share files with others while maintaining security</li>
                </ul>
              </div>

              <div class="section security-tips">
                <h2>🔒 Keep Your Account Safe</h2>
                <p>Your security is our top priority. Here are some tips to keep your account safe:</p>
                <ul class="features">
                  <li><strong>Use a Strong Password:</strong> Use a combination of letters, numbers, and special characters</li>
                  <li><strong>Enable 2FA:</strong> Activate Two-Factor Authentication in your security settings</li>
                  <li><strong>Logout Properly:</strong> Always log out when using shared or public devices</li>
                  <li><strong>Monitor Sessions:</strong> Regularly check active sessions in security settings</li>
                  <li><strong>Keep Email Secure:</strong> Never share your login credentials with anyone</li>
                </ul>
              </div>

              <div class="section">
                <h2>📱 How to Use SSAAS</h2>
                <p>Here's a quick guide to get you started:</p>
                <ol style="padding-left: 20px;">
                  <li><strong>Login to Dashboard:</strong> Access your personalized dashboard after login</li>
                  <li><strong>Upload Files:</strong> Click "My Drive" to upload and manage your files</li>
                  <li><strong>View Storage:</strong> Check your storage usage in the "Storage Info" section</li>
                  <li><strong>Update Profile:</strong> Customize your profile picture and information</li>
                  <li><strong>Manage Settings:</strong> Adjust language, timezone, and theme preferences</li>
                  <li><strong>Access Security:</strong> Enable 2FA, biometric login, and more security features</li>
                </ol>
              </div>

              <div style="text-align: center; margin: 30px 0;">
                <a href="http://localhost:3000/health" class="btn">Start Using SSAAS</a>
              </div>

              <div class="section">
                <h2>💡 Pro Tips</h2>
                <ul style="padding-left: 20px;">
                  <li>Regularly review and delete unused files to free up space</li>
                  <li>Use descriptive names for your files to find them easily</li>
                  <li>Enable automatic backups to never lose your data</li>
                  <li>Set up biometric login for faster and more secure access</li>
                  <li>Check your storage stats regularly to stay within limits</li>
                </ul>
              </div>

              <p style="margin-top: 30px;">
                If you have any questions or need help, our support team is here for you. 
                Just navigate to <span class="highlight">Help & Support</span> in your app.
              </p>
            </div>

            <div class="footer">
              <p><strong>Happy Clouding! ☁️</strong></p>
              <p>The SSAAS Team</p>
              <p style="font-size: 12px; color: #999;">
                This is an automated message. Please do not reply to this email.
              </p>
            </div>
          </div>
        </body>
        </html>
      `,
    };

    const info = await transporter.sendMail(mailOptions);
    console.log('✅ Welcome email sent:', info.messageId);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.error('❌ Error sending welcome email:', error);
    return { success: false, error: error.message };
  }
}

module.exports = {
  sendWelcomeEmail,
};

