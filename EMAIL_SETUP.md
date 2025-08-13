# Email & PDF System Setup Guide

## Overview
This mehendi website includes a complete email and PDF system for booking confirmations and contact form notifications.

## Features
- ✅ Customer booking confirmation emails with PDF attachments
- ✅ Business notification emails for new bookings
- ✅ Contact form notifications
- ✅ Professional email templates
- ✅ PDF generation for booking confirmations
- ✅ Mobile-responsive email designs

## Email Service Integration

### Option 1: Resend (Recommended)
1. Sign up at [resend.com](https://resend.com)
2. Get your API key
3. Add to environment variables:
   \`\`\`
   RESEND_API_KEY=your_api_key_here
   FROM_EMAIL=noreply@yourdomain.com
   \`\`\`

### Option 2: SendGrid
1. Sign up at [sendgrid.com](https://sendgrid.com)
2. Get your API key
3. Add to environment variables:
   \`\`\`
   SENDGRID_API_KEY=your_api_key_here
   FROM_EMAIL=noreply@yourdomain.com
   \`\`\`

### Option 3: Gmail SMTP
1. Enable 2-factor authentication on Gmail
2. Generate an app password
3. Add to environment variables:
   \`\`\`
   GMAIL_USER=your_email@gmail.com
   GMAIL_APP_PASSWORD=your_app_password
   FROM_EMAIL=your_email@gmail.com
   \`\`\`

## Environment Variables Setup

Create a `.env.local` file in your project root:

\`\`\`env
# Required
BUSINESS_EMAIL=uniquemehndiartists@gmail.com
FROM_EMAIL=noreply@yourdomain.com

# Choose one email service
RESEND_API_KEY=your_resend_api_key
# OR
SENDGRID_API_KEY=your_sendgrid_api_key
# OR
GMAIL_USER=your_gmail@gmail.com
GMAIL_APP_PASSWORD=your_app_password

# Optional
NODE_ENV=production
NEXT_PUBLIC_SITE_URL=https://yourdomain.com
\`\`\`

## PDF Generation

The system generates PDF confirmations for bookings. To enable full PDF generation:

### Option 1: Puppeteer (Server-side)
\`\`\`bash
npm install puppeteer
\`\`\`

### Option 2: External PDF Service
Use services like:
- HTMLtoPDF API
- PDFShift
- Bannerbear

## Email Templates

The system includes professional email templates:

1. **Booking Confirmation** - Sent to customers with PDF attachment
2. **Business Notification** - Sent to business for new bookings
3. **Contact Form** - Notifications for contact form submissions

## Testing

To test the email system:

1. Set up environment variables
2. Submit a booking or contact form
3. Check console logs for email sending status
4. Verify emails are received

## Production Deployment

1. Set up your chosen email service
2. Configure environment variables in your hosting platform
3. Test email delivery
4. Monitor email sending logs

## Troubleshooting

### Common Issues:
- **Emails not sending**: Check API keys and environment variables
- **PDF not generating**: Ensure PDF service is configured
- **Emails in spam**: Set up proper SPF/DKIM records
- **Rate limiting**: Check email service limits

### Support:
For technical support, check the email service documentation or contact their support team.
