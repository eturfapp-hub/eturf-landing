import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, role, phone } = body;

    // Validate required fields
    if (!name || typeof name !== "string" || !name.trim()) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid full name." },
        { status: 400 }
      );
    }

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json(
        { success: false, message: "Please provide a valid email address." },
        { status: 400 }
      );
    }

    const cleanedName = name.trim();
    const cleanedEmail = email.trim().toLowerCase();
    const cleanedRole = role || "player";
    const cleanedPhone = phone ? phone.trim() : "Not provided";

    const gmailUser = process.env.GMAIL_USER;
    const gmailPass = process.env.GMAIL_APP_PASSWORD;
    const receiverEmail = process.env.WAITLIST_RECEIVER_EMAIL || gmailUser;

    // Check if SMTP credentials are provided
    if (!gmailUser || !gmailPass) {
      console.warn(
        `[Waitlist API] GMAIL_USER or GMAIL_APP_PASSWORD is not set in environment variables.`
      );
      console.log(
        `[Waitlist API] Lead received: Name: ${cleanedName}, Email: ${cleanedEmail}, Role: ${cleanedRole}, Phone: ${cleanedPhone}`
      );

      // Return success for development preview so user experience is smooth
      return NextResponse.json({
        success: true,
        message:
          "Successfully joined the waitlist! (SMTP credentials missing in .env.local, check dev server logs)",
      });
    }

    // Configure Nodemailer transporter for Gmail SMTP
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
      connectionTimeout: 10000, // 10s connection timeout
      greetingTimeout: 10000,
      socketTimeout: 15000,
    });

    // 1. Admin Notification Email Template
    const adminMailOptions = {
      from: `"Eturf Waitlist Solution" <${gmailUser}>`,
      to: receiverEmail,
      subject: `⚽ New Waitlist Signup: ${cleanedName} (${cleanedRole.toUpperCase()})`,
      html: `
        <div style="font-family: Arial, sans-serif; background-color: #0c100d; color: #ffffff; padding: 24px; border-radius: 12px; max-width: 600px;">
          <h2 style="color: #ccff00; margin-top: 0;">🎉 New Lead Received for Eturf Solution!</h2>
          <p style="color: #a1a1aa; font-size: 15px;">A new user has requested priority access to the Eturf indoor sports booking solution.</p>
          <hr style="border: 1px solid rgba(255,255,255,0.1); margin: 20px 0;" />
          <table style="width: 100%; border-collapse: collapse; color: #ffffff; font-size: 15px;">
            <tr>
              <td style="padding: 8px 0; color: #a1a1aa; width: 120px;"><strong>Full Name:</strong></td>
              <td style="padding: 8px 0; font-weight: bold;">${cleanedName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #a1a1aa;"><strong>Email:</strong></td>
              <td style="padding: 8px 0;"><a href="mailto:${cleanedEmail}" style="color: #ccff00;">${cleanedEmail}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #a1a1aa;"><strong>Role:</strong></td>
              <td style="padding: 8px 0; text-transform: capitalize;">${cleanedRole}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #a1a1aa;"><strong>Phone:</strong></td>
              <td style="padding: 8px 0;">${cleanedPhone}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #a1a1aa;"><strong>Timestamp:</strong></td>
              <td style="padding: 8px 0;">${new Date().toLocaleString("en-US", { timeZone: "Asia/Dhaka" })} (BDT)</td>
            </tr>
          </table>
          <hr style="border: 1px solid rgba(255,255,255,0.1); margin: 20px 0;" />
          <p style="font-size: 12px; color: #71717a; text-align: center;">Eturf Landing Page Lead Generation Notification</p>
        </div>
      `,
    };

    // 2. User Welcome Confirmation Email Template
    const userMailOptions = {
      from: `"Eturf Team" <${gmailUser}>`,
      to: cleanedEmail,
      subject: `⚽ You're on the list! Welcome to the Eturf Waitlist`,
      html: `
        <div style="font-family: Arial, sans-serif; background-color: #0c100d; color: #ffffff; padding: 32px; border-radius: 16px; max-width: 600px; margin: 0 auto; border: 1px solid rgba(204,255,0,0.2);">
          <div style="text-align: center; margin-bottom: 24px;">
            <h1 style="color: #ccff00; font-size: 28px; margin: 0; font-weight: 800;">Eturf</h1>
            <p style="color: #a1a1aa; font-size: 14px; margin-top: 4px;">The Complete Indoor Sports Booking Solution</p>
          </div>
          
          <h2 style="color: #ffffff; font-size: 20px;">Welcome to the Waitlist, ${cleanedName}!</h2>
          
          <p style="color: #d4d4d8; font-size: 15px; line-height: 1.6;">
            Thank you for joining the waitlist for Sylhet's premier indoor sports booking solution. We are building the ultimate seamless booking experience to eliminate phone-call headaches, double bookings, and payment delays.
          </p>

          <div style="background-color: rgba(204,255,0,0.08); border-left: 4px solid #ccff00; padding: 16px; margin: 24px 0; border-radius: 4px;">
            <h4 style="color: #ccff00; margin: 0 0 8px 0; font-size: 15px;">What you get on the Waitlist:</h4>
            <ul style="color: #d4d4d8; font-size: 14px; margin: 0; padding-left: 20px; line-height: 1.6;">
              <li>Priority notification when launch opens in Sylhet</li>
              <li>Exclusive early-access updates for our pitch booking solution</li>
              <li>First access to instant slot reservations with your squad</li>
              <li>Direct line to the team to share feedback & requests</li>
            </ul>
          </div>

          <p style="color: #a1a1aa; font-size: 14px; line-height: 1.6;">
            We'll reach out directly as soon as early access slots open in Sylhet. Stay tuned!
          </p>

          <hr style="border: 1px solid rgba(255,255,255,0.1); margin: 24px 0;" />
          
          <p style="font-size: 12px; color: #71717a; text-align: center; margin: 0;">
            © ${new Date().getFullYear()} Eturf • The Indoor Sports Booking Solution for Bangladesh.<br />
            Sylhet, Bangladesh
          </p>
        </div>
      `,
    };

    // Always log lead to server output first so lead data is preserved
    console.log(
      `[Waitlist Lead Recorded]: Name: ${cleanedName}, Email: ${cleanedEmail}, Role: ${cleanedRole}, Phone: ${cleanedPhone}`
    );

    // Send both emails in parallel
    await Promise.all([
      transporter.sendMail(adminMailOptions),
      transporter.sendMail(userMailOptions),
    ]);

    return NextResponse.json({
      success: true,
      message: "Priority access reserved! Welcome email sent successfully.",
    });
  } catch (error: any) {
    console.error("[Waitlist API Error]:", error);

    let friendlyMessage = "Failed to process waitlist request. Please try again.";

    if (error?.code === "ENOTFOUND" || error?.code === "EDNS" || error?.syscall === "getaddrinfo") {
      friendlyMessage =
        "Network DNS lookup failed (smtp.gmail.com). Please check your internet connection or server network settings.";
    } else if (error?.code === "EAUTH" || error?.responseCode === 535) {
      friendlyMessage =
        "Gmail authentication failed. Please verify GMAIL_USER and GMAIL_APP_PASSWORD in .env.local (use a 16-character App Password).";
    } else if (error?.code === "ETIMEDOUT") {
      friendlyMessage = "Connection to Gmail SMTP server timed out. Please try again.";
    }

    return NextResponse.json(
      {
        success: false,
        message: friendlyMessage,
        details: process.env.NODE_ENV === "development" ? error?.message : undefined,
      },
      { status: 500 }
    );
  }
}
