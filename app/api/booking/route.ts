import { type NextRequest, NextResponse } from "next/server"
import { sendEmail, generatePDFFromHTML } from "@/lib/email/sender"
import { generateBookingConfirmationEmail, generateBusinessNotificationEmail } from "@/lib/email/templates"
import { generateBookingPDF } from "@/lib/pdf/booking-pdf"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { name, phone, email, date, time, message, serviceName, serviceId, servicePrice, serviceDuration } = body

    // Validate required fields
    if (!name || !phone || !email || !date || !time || !serviceName) {
      return NextResponse.json({ success: false, message: "All required fields must be provided" }, { status: 400 })
    }

    // Generate booking ID
    const bookingId = `BK${Date.now()}`

    // Prepare booking data
    const bookingData = {
      bookingId,
      customerName: name,
      customerEmail: email,
      customerPhone: phone,
      serviceName,
      serviceId,
      servicePrice,
      serviceDuration,
      appointmentDate: date,
      appointmentTime: time,
      message,
      status: "pending",
      createdAt: new Date().toISOString(),
    }

    // Generate PDF confirmation
    const pdfHTML = generateBookingPDF(bookingData)
    const pdfContent = await generatePDFFromHTML(pdfHTML)

    // Send confirmation email to customer with PDF attachment
    const customerEmailHTML = generateBookingConfirmationEmail(bookingData)
    const customerEmailSent = await sendEmail({
      to: email,
      subject: `Booking Confirmation - ${serviceName} (${bookingId})`,
      html: customerEmailHTML,
      attachments: [
        {
          filename: `booking-confirmation-${bookingId}.pdf`,
          content: pdfContent,
          contentType: "application/pdf",
        },
      ],
    })

    // Send notification email to business
    const businessEmailHTML = generateBusinessNotificationEmail(bookingData)
    const businessEmailSent = await sendEmail({
      to: process.env.BUSINESS_EMAIL || "uniquemehndiartists@gmail.com",
      subject: `🎉 New Booking: ${serviceName} - ${name}`,
      html: businessEmailHTML,
      attachments: [
        {
          filename: `booking-details-${bookingId}.pdf`,
          content: pdfContent,
          contentType: "application/pdf",
        },
      ],
    })

    // Log booking details (in production, save to database)
    console.log("New booking processed:", {
      bookingId,
      customerName: name,
      serviceName,
      appointmentDate: date,
      appointmentTime: time,
      customerEmailSent,
      businessEmailSent,
      timestamp: new Date().toISOString(),
    })

    return NextResponse.json({
      success: true,
      message: "Booking submitted successfully! Check your email for confirmation.",
      bookingId,
      emailSent: customerEmailSent,
    })
  } catch (error) {
    console.error("Booking API error:", error)
    return NextResponse.json(
      { success: false, message: "Failed to process booking. Please try again." },
      { status: 500 },
    )
  }
}
