import { type NextRequest, NextResponse } from "next/server"
import { sendEmail } from "@/lib/email/sender"
import { generateContactNotificationEmail } from "@/lib/email/templates"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { fullName, email, message } = body

    // Validate required fields
    if (!fullName || !email || !message) {
      return NextResponse.json({ success: false, message: "All fields are required" }, { status: 400 })
    }

    // Generate contact ID
    const contactId = `CT${Date.now()}`

    // Prepare contact data
    const contactData = {
      contactId,
      customerName: fullName,
      customerEmail: email,
      message,
      status: "new",
      createdAt: new Date().toISOString(),
    }

    // Send notification email to business
    const businessEmailHTML = generateContactNotificationEmail(contactData)
    const businessEmailSent = await sendEmail({
      to: process.env.BUSINESS_EMAIL || "uniquemehndiartists@gmail.com",
      subject: `📧 New Contact Form: ${fullName}`,
      html: businessEmailHTML,
    })

    // Send confirmation email to customer
    const customerConfirmationHTML = `
      <!DOCTYPE html>
      <html>
      <head>
          <style>
              body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px; }
              .header { background: linear-gradient(135deg, #f43f5e, #ec4899); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
              .content { background: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1); }
          </style>
      </head>
      <body>
          <div class="header">
              <h1>Thank You for Contacting Us!</h1>
          </div>
          <div class="content">
              <h2>Dear ${fullName},</h2>
              <p>Thank you for reaching out to Unique Mehndi Artists. We have received your message and will get back to you within 24 hours.</p>
              <p><strong>Your Message:</strong></p>
              <p style="background: #f8fafc; padding: 15px; border-radius: 8px; border-left: 4px solid #f43f5e;">${message}</p>
              <p>If you have any urgent queries, please feel free to call us at +91 9876543210.</p>
              <p>Best regards,<br><strong>Unique Mehndi Artists Team</strong></p>
          </div>
      </body>
      </html>
    `

    const customerEmailSent = await sendEmail({
      to: email,
      subject: "Thank you for contacting Unique Mehndi Artists",
      html: customerConfirmationHTML,
    })

    // Log contact details (in production, save to database)
    console.log("New contact form submission:", {
      contactId,
      customerName: fullName,
      customerEmail: email,
      businessEmailSent,
      customerEmailSent,
      timestamp: new Date().toISOString(),
    })

    return NextResponse.json({
      success: true,
      message: "Message sent successfully! We will get back to you soon.",
      contactId,
      emailSent: customerEmailSent,
    })
  } catch (error) {
    console.error("Contact API error:", error)
    return NextResponse.json({ success: false, message: "Failed to send message. Please try again." }, { status: 500 })
  }
}
