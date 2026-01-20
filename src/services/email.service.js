const transporter = require('../config/mailer');
const config = require('../config/config');
const logger = require('../config/logger');

const sendEmail = async ({ to, subject, html, text }) => {
  try {
    const mailOptions = {
      from: `"Performance Tracker" <${config.email.user}>`,
      to,
      subject,
      // prefer HTML, but allow plain text fallback
      text: text || undefined,
      html: html || undefined,
    };

    const info = await transporter.sendMail(mailOptions);

    logger.info('Email sent', {
      to,
      subject,
      messageId: info.messageId,
    });
  } catch (err) {
    logger.error('Email send failed', {
      error: err.message,
      to,
      subject,
    });
    // Do not throw again – email failure should not crash API
  }
};

const sendWelcomeEmail = async ({ to, name }) => {
  const subject = 'Welcome to Performance Tracker';
  const html = `
    <p>Hi ${name},</p>
    <p>Welcome to <strong>Performance Tracker</strong>! 🎯</p>
    <p>You can now start adding your goals and performance records.</p>
  `;

  await sendEmail({ to, subject, html });
};

const sendPasswordResetEmail = async ({ to, name, resetLink }) => {
  const subject = 'Reset your Performance Tracker password';
  const html = `
    <p>Hi ${name},</p>
    <p>You requested a password reset. Click the link below to set a new password:</p>
    <p><a href="${resetLink}">Reset Password</a></p>
    <p>If you did not request this, you can ignore this email.</p>
  `;

  await sendEmail({ to, subject, html });
};

module.exports = {
  sendEmail,
  sendWelcomeEmail,
  sendPasswordResetEmail,
};
