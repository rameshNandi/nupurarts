import type { BookingEmailData } from "@/lib/email/templates"

export function generateBookingPDF(data: BookingEmailData): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Booking Confirmation - ${data.bookingId}</title>
    <style>
        @page {
            margin: 40px;
            size: A4;
        }
        
        body {
            font-family: 'Arial', sans-serif;
            line-height: 1.6;
            color: #333;
            margin: 0;
            padding: 0;
        }
        
        .header {
            text-align: center;
            border-bottom: 3px solid #f43f5e;
            padding-bottom: 20px;
            margin-bottom: 30px;
        }
        
        .logo {
            font-size: 28px;
            font-weight: bold;
            color: #f43f5e;
            margin-bottom: 10px;
        }
        
        .booking-id {
            background: #fef7ff;
            padding: 10px 20px;
            border-radius: 25px;
            display: inline-block;
            font-weight: bold;
            color: #be185d;
            border: 2px solid #f9a8d4;
        }
        
        .section {
            margin: 30px 0;
        }
        
        .section-title {
            font-size: 20px;
            font-weight: bold;
            color: #1e293b;
            border-bottom: 2px solid #e2e8f0;
            padding-bottom: 10px;
            margin-bottom: 20px;
        }
        
        .details-grid {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 20px;
            margin: 20px 0;
        }
        
        .detail-item {
            background: #f8fafc;
            padding: 15px;
            border-radius: 8px;
            border-left: 4px solid #f43f5e;
        }
        
        .detail-label {
            font-weight: bold;
            color: #64748b;
            font-size: 14px;
            margin-bottom: 5px;
        }
        
        .detail-value {
            color: #1e293b;
            font-size: 16px;
        }
        
        .full-width {
            grid-column: 1 / -1;
        }
        
        .service-details {
            background: #fef7ff;
            padding: 20px;
            border-radius: 10px;
            border: 1px solid #f9a8d4;
            margin: 20px 0;
        }
        
        .service-details h3 {
            color: #be185d;
            margin-top: 0;
            margin-bottom: 15px;
        }
        
        .service-work-list {
            background: #fff;
            padding: 15px;
            border-radius: 8px;
            margin: 15px 0;
        }
        
        .service-work-list ul {
            margin: 10px 0;
            padding-left: 20px;
        }
        
        .service-work-list li {
            margin: 8px 0;
            color: #374151;
        }
        
        .instructions {
            background: #fef7ff;
            padding: 20px;
            border-radius: 10px;
            border: 1px solid #f9a8d4;
            margin: 30px 0;
        }
        
        .instructions h3 {
            color: #be185d;
            margin-top: 0;
        }
        
        .instructions ul {
            margin: 15px 0;
            padding-left: 20px;
        }
        
        .instructions li {
            margin: 8px 0;
        }
        
        .footer {
            margin-top: 50px;
            padding-top: 20px;
            border-top: 2px solid #e2e8f0;
            text-align: center;
            color: #64748b;
        }
        
        .contact-info {
            background: #f1f5f9;
            padding: 20px;
            border-radius: 10px;
            margin: 20px 0;
        }
        
        .qr-placeholder {
            width: 100px;
            height: 100px;
            background: #e2e8f0;
            border-radius: 10px;
            display: flex;
            align-items: center;
            justify-content: center;
            margin: 20px auto;
            color: #64748b;
            font-size: 12px;
        }
        
        @media print {
            .no-print {
                display: none;
            }
        }
    </style>
</head>
<body>
    <div class="header">
        <div class="logo">Unique Mehndi Artists</div>
        <h1>Booking Confirmation</h1>
        <div class="booking-id">Booking ID: ${data.bookingId}</div>
    </div>
    
    <div class="section">
        <div class="section-title">Customer Information</div>
        <div class="details-grid">
            <div class="detail-item">
                <div class="detail-label">Full Name</div>
                <div class="detail-value">${data.customerName}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Phone Number</div>
                <div class="detail-value">${data.customerPhone}</div>
            </div>
            <div class="detail-item full-width">
                <div class="detail-label">Email Address</div>
                <div class="detail-value">${data.customerEmail}</div>
            </div>
        </div>
    </div>
    
    <div class="section">
        <div class="section-title">Service Details</div>
        <div class="details-grid">
            <div class="detail-item full-width">
                <div class="detail-label">Service Name</div>
                <div class="detail-value">${data.serviceName}</div>
            </div>
            ${
              data.servicePrice
                ? `
            <div class="detail-item">
                <div class="detail-label">Price</div>
                <div class="detail-value">${data.servicePrice}</div>
            </div>
            `
                : ""
            }
            ${
              data.serviceDuration
                ? `
            <div class="detail-item">
                <div class="detail-label">Duration</div>
                <div class="detail-value">${data.serviceDuration}</div>
            </div>
            `
                : ""
            }
        </div>
        
        <!-- Added detailed service work description -->
        <div class="service-details">
            <h3>What We'll Do for Your ${data.serviceName}</h3>
            <div class="service-work-list">
                ${getServiceWorkDetails(data.serviceName)}
            </div>
        </div>
    </div>
    
    <div class="section">
        <div class="section-title">Appointment Details</div>
        <div class="details-grid">
            <div class="detail-item">
                <div class="detail-label">Date</div>
                <div class="detail-value">${new Date(data.appointmentDate).toLocaleDateString("en-IN", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}</div>
            </div>
            <div class="detail-item">
                <div class="detail-label">Time</div>
                <div class="detail-value">${data.appointmentTime}</div>
            </div>
            ${
              data.message
                ? `
            <div class="detail-item full-width">
                <div class="detail-label">Special Instructions</div>
                <div class="detail-value">${data.message}</div>
            </div>
            `
                : ""
            }
        </div>
    </div>
    
    <div class="instructions">
        <h3>Important Instructions</h3>
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <div>
                <h4>Before Your Appointment:</h4>
                <ul>
                    <li>Arrive 10 minutes early</li>
                    <li>Bring a valid ID</li>
                    <li>Ensure hands/nails are clean</li>
                    <li>Avoid oils or lotions</li>
                </ul>
            </div>
            <div>
                <h4>What to Expect:</h4>
                <ul>
                    <li>Professional consultation</li>
                    <li>High-quality materials</li>
                    <li>Expert application</li>
                    <li>Aftercare instructions</li>
                </ul>
            </div>
        </div>
    </div>
    
    <div class="contact-info">
        <div class="section-title">Contact Information</div>
        <div style="display: grid; grid-template-columns: 1fr auto; gap: 20px; align-items: center;">
            <div>
                <p><strong>Unique Mehndi Artists</strong></p>
                <p>📍 Malad West, Mumbai, Maharashtra 400064</p>
                <p>📞 +91 9876543210</p>
                <p>✉️ uniquemehndiartists@gmail.com</p>
                <p>🕒 Mon - Sun: 9:00 AM - 9:00 PM</p>
            </div>
            <div class="qr-placeholder">
                QR Code
            </div>
        </div>
    </div>
    
    <div class="footer">
        <p><strong>Thank you for choosing Unique Mehndi Artists!</strong></p>
        <p>For any changes or queries, please contact us at least 4 hours in advance.</p>
        <p style="font-size: 12px; margin-top: 20px;">
            Generated on ${new Date().toLocaleString("en-IN")} | Booking ID: ${data.bookingId}
        </p>
    </div>
</body>
</html>
  `
}

function getServiceWorkDetails(serviceName: string): string {
  const serviceDetails: { [key: string]: string[] } = {
    // Mehendi Services
    "Bridal Mehendi": [
      "Full hand intricate bridal design with traditional motifs",
      "Feet mehendi with matching patterns",
      "Name incorporation in the design",
      "Touch-up service if needed",
      "Aftercare kit provided",
    ],
    "Arabic Mehendi": [
      "Bold Arabic patterns on palms and fingers",
      "Floral and geometric designs",
      "Quick-drying natural henna",
      "Design customization as per preference",
    ],
    "Simple Mehendi": [
      "Basic floral patterns on palms",
      "Finger tip designs",
      "Quick application (30-45 minutes)",
      "Perfect for casual occasions",
    ],
    "Party Mehendi": [
      "Trendy contemporary designs",
      "Mix of traditional and modern patterns",
      "Glitter application (optional)",
      "Photo-ready designs",
    ],

    // Nail Polish Services
    "Gel Nail Polish": [
      "Professional nail preparation and cuticle care",
      "Base coat application for nail protection",
      "2-3 coats of premium gel polish",
      "UV/LED curing for long-lasting finish",
      "Top coat for extra shine and durability",
      "Hand massage with moisturizer",
    ],
    "French Manicure": [
      "Complete nail shaping and filing",
      "Cuticle trimming and care",
      "Classic white tip application",
      "Natural pink or nude base",
      "Professional finishing with top coat",
    ],
    "Nail Art Design": [
      "Custom nail art as per your choice",
      "Hand-painted designs or decals",
      "Rhinestone or glitter application",
      "3D nail art elements (if requested)",
      "Protective top coat application",
    ],
    "Basic Manicure": [
      "Nail trimming and shaping",
      "Cuticle care and cleaning",
      "Hand exfoliation and massage",
      "Regular nail polish application",
      "Quick-dry top coat",
    ],
  }

  const details = serviceDetails[serviceName] || [
    "Professional consultation and design planning",
    "High-quality materials and tools",
    "Expert application by certified artists",
    "Aftercare instructions provided",
    "Touch-up guidance if needed",
  ]

  return `<ul>${details.map((detail) => `<li>${detail}</li>`).join("")}</ul>`
}
