import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { createRateLimiter, escapeHtml, parseWaitlist } from "@/lib/waitlist";

// At most 5 sign-ups per address every 10 minutes. In memory, so on a serverless host it slows abuse down rather than stopping it.
const allow = createRateLimiter(5, 10 * 60 * 1000);
const MAX_BODY_BYTES = 4000;

export async function POST(request: Request) {
  try {
    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
    if (!allow(ip)) {
      return NextResponse.json(
        { success: false, message: "Too many attempts. Please try again in a few minutes." },
        { status: 429 }
      );
    }

    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) {
      return NextResponse.json({ success: false, message: "That request is too large." }, { status: 413 });
    }
    let body: unknown;
    try {
      body = JSON.parse(raw);
    } catch {
      return NextResponse.json({ success: false, message: "Please fill in the form." }, { status: 400 });
    }

    const parsed = parseWaitlist(body);
    if (!parsed.ok) {
      return NextResponse.json({ success: false, message: parsed.message }, { status: 400 });
    }

    const cleanedName = parsed.value.name;
    const cleanedEmail = parsed.value.email;
    const cleanedRole = parsed.value.role;
    const cleanedPhone = parsed.value.phone || "Not provided";
    // Only these go inside the HTML emails: text typed by a visitor must never become markup or a link.
    const h = {
      name: escapeHtml(cleanedName),
      email: escapeHtml(cleanedEmail),
      role: escapeHtml(cleanedRole),
      phone: escapeHtml(cleanedPhone),
    };

    const gmailUser = process.env.GMAIL_USER;
    const gmailPass = process.env.GMAIL_APP_PASSWORD;
    const receiverEmail = process.env.WAITLIST_RECEIVER_EMAIL || gmailUser;

    // Check if SMTP credentials are provided
    if (!gmailUser || !gmailPass) {
      console.warn("[Waitlist API] GMAIL_USER or GMAIL_APP_PASSWORD is not set.");
      if (process.env.NODE_ENV === "production") {
        return NextResponse.json(
          { success: false, message: "Sign-ups are temporarily unavailable. Please try again later." },
          { status: 503 }
        );
      }
      // Local development only: pretend it worked so the form can be tried without a mailbox.
      return NextResponse.json({
        success: true,
        message: "Successfully joined the waitlist! (mail settings missing in .env.local, nothing was sent)",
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
              <td style="padding: 8px 0; font-weight: bold;">${h.name}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #a1a1aa;"><strong>Email:</strong></td>
              <td style="padding: 8px 0;"><a href="mailto:${h.email}" style="color: #ccff00;">${h.email}</a></td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #a1a1aa;"><strong>Role:</strong></td>
              <td style="padding: 8px 0; text-transform: capitalize;">${h.role}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #a1a1aa;"><strong>Phone:</strong></td>
              <td style="padding: 8px 0;">${h.phone}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #a1a1aa;"><strong>Consent:</strong></td>
              <td style="padding: 8px 0;">Agreed to the Privacy Policy and to be contacted about the launch</td>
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
          
          <h2 style="color: #ffffff; font-size: 20px;">Welcome to the Waitlist, ${h.name}!</h2>
          
          <p style="color: #d4d4d8; font-size: 15px; line-height: 1.6;">
            Thank you for joining the waitlist for Sylhet's premier indoor sports booking solution. We are building the ultimate seamless booking experience to eliminate phone-call headaches, double bookings, and payment delays.
          </p>

          <div style="background-color: rgba(204,255,0,0.08); border-left: 4px solid #ccff00; padding: 16px; margin: 24px 0; border-radius: 4px;">
            <h4 style="color: #ccff00; margin: 0 0 8px 0; font-size: 15px;">What you get on the Waitlist:</h4>
            <ul style="color: #d4d4d8; font-size: 14px; margin: 0; padding-left: 20px; line-height: 1.6;">
              <li>Priority notification when launch opens in Sylhet</li>
              <li>Exclusive early-access updates for our pitch booking solution</li>
              <li>First access to fast slot reservations with your squad</li>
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
      `[Waitlist Lead Recorded]: Name: ${cleanedName}, Email: ${cleanedEmail}, Role: ${cleanedRole}, Phone: ${cleanedPhone}, Agreed to Privacy Policy and contact: yes, at ${new Date().toISOString()}`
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
  } catch (error) {
    console.error("[Waitlist API Error]:", error);

    const friendlyMessage = "Failed to process waitlist request. Please try again.";

    return NextResponse.json(
      {
        success: false,
        message: friendlyMessage,
        details: process.env.NODE_ENV === "development" && error instanceof Error ? error.message : undefined,
      },
      { status: 500 }
    );
  }
}
