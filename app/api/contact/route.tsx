import { type NextRequest, NextResponse } from "next/server"
import clientPromise from "@/lib/mongodb"
import nodemailer from "nodemailer"
import { siteConfig } from "@/lib/config"

// Create nodemailer transporter
const transporter = nodemailer.createTransporter({
  host: process.env.SMTP_HOST || "smtp.gmail.com",
  port: Number.parseInt(process.env.SMTP_PORT || "587"),
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { firstName, lastName, email, phone, company, message } = body

    // Validate required fields
    if (!firstName || !lastName || !email || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 })
    }

    // Connect to MongoDB
    const client = await clientPromise
    const db = client.db("sharma_energy_solutions")
    const collection = db.collection("inquiries")

    // Create inquiry document
    const inquiry = {
      firstName,
      lastName,
      email,
      phone: phone || null,
      company: company || null,
      message,
      source: "website",
      status: "new",
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    // Save to database
    const result = await collection.insertOne(inquiry)

    // Send admin notification email
    const adminEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #00522C; color: white; padding: 20px; text-align: center;">
          <h1 style="margin: 0; font-size: 24px;">New Contact Form Submission</h1>
        </div>
        
        <div style="padding: 30px; background-color: #f9f9f9;">
          <h2 style="color: #00522C; margin-bottom: 20px;">Contact Details</h2>
          
          <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px;">
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold; width: 30%;">Name:</td>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;">${firstName} ${lastName}</td>
            </tr>
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Email:</td>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;"><a href="mailto:${email}" style="color: #00522C;">${email}</a></td>
            </tr>
            ${
              phone
                ? `
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Phone:</td>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;"><a href="tel:${phone}" style="color: #00522C;">${phone}</a></td>
            </tr>
            `
                : ""
            }
            ${
              company
                ? `
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Company:</td>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;">${company}</td>
            </tr>
            `
                : ""
            }
            <tr>
              <td style="padding: 10px; border-bottom: 1px solid #ddd; font-weight: bold;">Submitted:</td>
              <td style="padding: 10px; border-bottom: 1px solid #ddd;">${new Date().toLocaleString()}</td>
            </tr>
          </table>
          
          <h3 style="color: #00522C; margin-bottom: 10px;">Message:</h3>
          <div style="background-color: white; padding: 20px; border-left: 4px solid #D4AF37; margin-bottom: 20px;">
            <p style="margin: 0; line-height: 1.6;">${message}</p>
          </div>
          
          <div style="text-align: center; margin-top: 30px;">
            <a href="${siteConfig.url}/admin/inquiries" 
               style="background-color: #00522C; color: white; padding: 12px 24px; text-decoration: none; border-radius: 5px; display: inline-block;">
              View in Admin Panel
            </a>
          </div>
        </div>
        
        <div style="background-color: #00522C; color: white; padding: 15px; text-align: center; font-size: 12px;">
          <p style="margin: 0;">© ${new Date().getFullYear()} ${siteConfig.name}. All rights reserved.</p>
        </div>
      </div>
    `

    await transporter.sendMail({
      from: `"${siteConfig.name}" <${process.env.SMTP_USER}>`,
      to: siteConfig.contact.email,
      subject: `New Contact Form Submission - ${firstName} ${lastName}`,
      html: adminEmailHtml,
    })

    // Send auto-reply email to user
    const userEmailHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #00522C; color: white; padding: 20px; text-align: center;">
          <h1 style="margin: 0; font-size: 24px;">Thank You for Contacting Us</h1>
        </div>
        
        <div style="padding: 30px; background-color: #f9f9f9;">
          <p style="font-size: 16px; margin-bottom: 20px;">Dear ${firstName},</p>
          
          <p style="line-height: 1.6; margin-bottom: 20px;">
            Thank you for reaching out to ${siteConfig.name}. We have received your inquiry and our team will review it carefully.
          </p>
          
          <p style="line-height: 1.6; margin-bottom: 20px;">
            We typically respond to all inquiries within 24 hours during business days. If your matter is urgent, 
            please don't hesitate to call us at <a href="tel:${siteConfig.contact.phone}" style="color: #00522C;">${siteConfig.contact.phone}</a>.
          </p>
          
          <div style="background-color: white; padding: 20px; border-left: 4px solid #D4AF37; margin: 20px 0;">
            <h3 style="color: #00522C; margin-top: 0;">Your Message:</h3>
            <p style="margin-bottom: 0; line-height: 1.6; font-style: italic;">"${message}"</p>
          </div>
          
          <p style="line-height: 1.6; margin-bottom: 20px;">
            In the meantime, feel free to explore our <a href="${siteConfig.url}/#services" style="color: #00522C;">services</a> 
            or read our latest <a href="${siteConfig.url}/blog" style="color: #00522C;">blog posts</a> to learn more about 
            how we can help optimize your energy strategy.
          </p>
          
          <p style="line-height: 1.6;">
            Best regards,<br>
            <strong>The ${siteConfig.name} Team</strong>
          </p>
        </div>
        
        <div style="background-color: #00522C; color: white; padding: 20px; text-align: center;">
          <p style="margin: 0 0 10px 0; font-size: 14px;">
            <strong>${siteConfig.name}</strong>
          </p>
          <p style="margin: 0 0 5px 0; font-size: 12px;">${siteConfig.contact.address}</p>
          <p style="margin: 0 0 5px 0; font-size: 12px;">
            <a href="tel:${siteConfig.contact.phone}" style="color: #D4AF37; text-decoration: none;">${siteConfig.contact.phone}</a> | 
            <a href="mailto:${siteConfig.contact.email}" style="color: #D4AF37; text-decoration: none;">${siteConfig.contact.email}</a>
          </p>
          <p style="margin: 10px 0 0 0; font-size: 11px; opacity: 0.8;">
            © ${new Date().getFullYear()} ${siteConfig.name}. All rights reserved.
          </p>
        </div>
      </div>
    `

    await transporter.sendMail({
      from: `"${siteConfig.name}" <${process.env.SMTP_USER}>`,
      to: email,
      subject: `Thank you for contacting ${siteConfig.name}`,
      html: userEmailHtml,
    })

    return NextResponse.json(
      {
        message: "Inquiry submitted successfully",
        id: result.insertedId,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("Contact form error:", error)
    return NextResponse.json({ error: "Failed to submit inquiry" }, { status: 500 })
  }
}
