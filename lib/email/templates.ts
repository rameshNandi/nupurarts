export interface BookingEmailData {
  customerName: string
  customerEmail: string
  customerPhone: string
  serviceName: string
  servicePrice?: string
  serviceDuration?: string
  appointmentDate: string
  appointmentTime: string
  message?: string
  bookingId: string
}

export interface ContactEmailData {
  customerName: string
  customerEmail: string
  message: string
  contactId: string
}

export function generateBookingConfirmationEmail(data: BookingEmailData): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Booking Confirmation - Unique Mehndi Artists</title>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #fdf2f8;
        }
        .header {
            background: linear-gradient(135deg, #f43f5e, #ec4899);
            color: white;
            padding: 30px;
            text-align: center;
            border-radius: 10px 10px 0 0;
        }
        .content {
            background: white;
            padding: 30px;
            border-radius: 0 0 10px 10px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .booking-details {
            background: #fef7ff;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
            border-left: 4px solid #f43f5e;
        }
        .detail-row {
            display: flex;
            justify-content: space-between;
            margin: 10px 0;
            padding: 8px 0;
            border-bottom: 1px solid #f1f5f9;
        }
        .detail-label {
            font-weight: bold;
            color: #64748b;
        }
        .detail-value {
            color: #1e293b;
        }
        .footer {
            text-align: center;
            margin-top: 30px;
            padding: 20px;
            background: #f8fafc;
            border-radius: 8px;
            color: #64748b;
        }
        .logo {
            font-size: 24px;
            font-weight: bold;
            margin-bottom: 10px;
        }
        .contact-info {
            margin-top: 20px;
            font-size: 14px;
        }
    </style>
</head>
<body>
    <div class="header">
        <div class="logo">Unique Mehndi Artists</div>
        <h1>Booking Confirmation</h1>
        <p>Thank you for choosing our services!</p>
    </div>
    
    <div class="content">
        <h2>Dear ${data.customerName},</h2>
        <p>We're excited to confirm your booking with Unique Mehndi Artists. Here are your booking details:</p>
        
        <div class="booking-details">
            <h3 style="color: #f43f5e; margin-top: 0;">Booking Details</h3>
            
            <div class="detail-row">
                <span class="detail-label">Booking ID:</span>
                <span class="detail-value">${data.bookingId}</span>
            </div>
            
            <div class="detail-row">
                <span class="detail-label">Service:</span>
                <span class="detail-value">${data.serviceName}</span>
            </div>
            
            ${
              data.servicePrice
                ? `
            <div class="detail-row">
                <span class="detail-label">Price:</span>
                <span class="detail-value">${data.servicePrice}</span>
            </div>
            `
                : ""
            }
            
            ${
              data.serviceDuration
                ? `
            <div class="detail-row">
                <span class="detail-label">Duration:</span>
                <span class="detail-value">${data.serviceDuration}</span>
            </div>
            `
                : ""
            }
            
            <div class="detail-row">
                <span class="detail-label">Date:</span>
                <span class="detail-value">${new Date(data.appointmentDate).toLocaleDateString("en-IN", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}</span>
            </div>
            
            <div class="detail-row">
                <span class="detail-label">Time:</span>
                <span class="detail-value">${data.appointmentTime}</span>
            </div>
            
            <div class="detail-row">
                <span class="detail-label">Contact:</span>
                <span class="detail-value">${data.customerPhone}</span>
            </div>
            
            ${
              data.message
                ? `
            <div class="detail-row">
                <span class="detail-label">Message:</span>
                <span class="detail-value">${data.message}</span>
            </div>
            `
                : ""
            }
        </div>
        
        <h3>What's Next?</h3>
        <ul>
            <li>We will call you 24 hours before your appointment to confirm</li>
            <li>Please arrive 10 minutes early for your appointment</li>
            <li>Bring a valid ID for verification</li>
            <li>For any changes, please contact us at least 4 hours in advance</li>
        </ul>
        
        <h3>Important Notes:</h3>
        <ul>
            <li>Please ensure your hands/nails are clean before the appointment</li>
            <li>Avoid using any oils or lotions on the day of service</li>
            <li>For mehendi services, wear comfortable clothing</li>
        </ul>
    </div>
    
    <div class="footer">
        <div class="contact-info">
            <strong>Unique Mehndi Artists</strong><br>
            Phone: +91 9876543210<br>
            Email: uniquemehndiartists@gmail.com<br>
            Address: Malad West, Mumbai, Maharashtra 400064
        </div>
        <p style="margin-top: 15px; font-size: 12px;">
            This is an automated email. Please do not reply to this email address.
        </p>
    </div>
</body>
</html>
  `
}

export function generateBusinessNotificationEmail(data: BookingEmailData): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Booking - Unique Mehndi Artists</title>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f8fafc;
        }
        .header {
            background: linear-gradient(135deg, #1e293b, #475569);
            color: white;
            padding: 30px;
            text-align: center;
            border-radius: 10px 10px 0 0;
        }
        .content {
            background: white;
            padding: 30px;
            border-radius: 0 0 10px 10px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .booking-details {
            background: #f1f5f9;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
            border-left: 4px solid #1e293b;
        }
        .detail-row {
            display: flex;
            justify-content: space-between;
            margin: 10px 0;
            padding: 8px 0;
            border-bottom: 1px solid #e2e8f0;
        }
        .detail-label {
            font-weight: bold;
            color: #475569;
        }
        .detail-value {
            color: #1e293b;
        }
        .urgent {
            background: #fef2f2;
            border: 1px solid #fecaca;
            padding: 15px;
            border-radius: 8px;
            margin: 20px 0;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>🎉 New Booking Received!</h1>
        <p>Booking ID: ${data.bookingId}</p>
    </div>
    
    <div class="content">
        <div class="urgent">
            <strong>⚡ Action Required:</strong> Please confirm this booking and contact the customer within 2 hours.
        </div>
        
        <div class="booking-details">
            <h3 style="color: #1e293b; margin-top: 0;">Customer Information</h3>
            
            <div class="detail-row">
                <span class="detail-label">Name:</span>
                <span class="detail-value">${data.customerName}</span>
            </div>
            
            <div class="detail-row">
                <span class="detail-label">Email:</span>
                <span class="detail-value">${data.customerEmail}</span>
            </div>
            
            <div class="detail-row">
                <span class="detail-label">Phone:</span>
                <span class="detail-value">${data.customerPhone}</span>
            </div>
        </div>
        
        <div class="booking-details">
            <h3 style="color: #1e293b; margin-top: 0;">Service Details</h3>
            
            <div class="detail-row">
                <span class="detail-label">Service:</span>
                <span class="detail-value">${data.serviceName}</span>
            </div>
            
            ${
              data.servicePrice
                ? `
            <div class="detail-row">
                <span class="detail-label">Price:</span>
                <span class="detail-value">${data.servicePrice}</span>
            </div>
            `
                : ""
            }
            
            ${
              data.serviceDuration
                ? `
            <div class="detail-row">
                <span class="detail-label">Duration:</span>
                <span class="detail-value">${data.serviceDuration}</span>
            </div>
            `
                : ""
            }
            
            <div class="detail-row">
                <span class="detail-label">Date:</span>
                <span class="detail-value">${new Date(data.appointmentDate).toLocaleDateString("en-IN", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}</span>
            </div>
            
            <div class="detail-row">
                <span class="detail-label">Time:</span>
                <span class="detail-value">${data.appointmentTime}</span>
            </div>
            
            ${
              data.message
                ? `
            <div class="detail-row">
                <span class="detail-label">Customer Message:</span>
                <span class="detail-value">${data.message}</span>
            </div>
            `
                : ""
            }
        </div>
        
        <h3>Next Steps:</h3>
        <ol>
            <li>Call the customer to confirm the booking</li>
            <li>Add the appointment to your calendar</li>
            <li>Prepare materials for the service</li>
            <li>Send reminder 24 hours before the appointment</li>
        </ol>
    </div>
</body>
</html>
  `
}

export function generateContactNotificationEmail(data: ContactEmailData): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>New Contact Form Submission</title>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            line-height: 1.6;
            color: #333;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            background-color: #f8fafc;
        }
        .header {
            background: linear-gradient(135deg, #059669, #10b981);
            color: white;
            padding: 30px;
            text-align: center;
            border-radius: 10px 10px 0 0;
        }
        .content {
            background: white;
            padding: 30px;
            border-radius: 0 0 10px 10px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .message-box {
            background: #f0fdf4;
            padding: 20px;
            border-radius: 8px;
            margin: 20px 0;
            border-left: 4px solid #059669;
        }
    </style>
</head>
<body>
    <div class="header">
        <h1>📧 New Contact Form Submission</h1>
        <p>Contact ID: ${data.contactId}</p>
    </div>
    
    <div class="content">
        <h3>Customer Details:</h3>
        <p><strong>Name:</strong> ${data.customerName}</p>
        <p><strong>Email:</strong> ${data.customerEmail}</p>
        
        <div class="message-box">
            <h4>Message:</h4>
            <p>${data.message}</p>
        </div>
        
        <p><strong>Submitted:</strong> ${new Date().toLocaleString("en-IN")}</p>
        
        <hr>
        <p><em>Please respond to this inquiry within 24 hours for the best customer experience.</em></p>
    </div>
</body>
</html>
  `
}
