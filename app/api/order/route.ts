// app/api/order/route.ts
import { NextResponse } from "next/server";
import nodemailer from 'nodemailer';

export async function POST(request: Request) {
  try {
    const data = await request.json();

    const {
      planSlug,
      planLabel,
      planPrice,
      name,
      email,
      whatsapp,
      country,
      deviceType,
      paymentMethod,
      notes,
    } = data;

    if (!name || !email || !planLabel) {
      return NextResponse.json(
        { error: "Missing required fields." },
        { status: 400 }
      );
    }

    // Configure transporter using environment variables
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: false, // true for 465, false for other ports
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const toEmail = process.env.ORDER_TO_EMAIL || process.env.SMTP_USER;

    const htmlBody = `
      <h2>New IPTV order from iboproapp.tv</h2>
      <p><strong>Plan:</strong> ${planLabel} (${planSlug}) – ${planPrice}</p>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>WhatsApp:</strong> ${whatsapp || "-"} </p>
      <p><strong>Country:</strong> ${country || "-"} </p>
      <p><strong>Device type:</strong> ${deviceType || "-"} </p>
      <p><strong>Preferred payment method:</strong> ${
        paymentMethod || "-"
      }</p>
      <p><strong>Notes:</strong><br/>${notes ? notes.replace(/\n/g, "<br/>") : "-"} </p>
      <hr/>
      <p style="font-size:12px;color:#666;">
        This order was submitted from the website form. You still need to confirm payment and activate the subscription in your panel.
      </p>
    `;

    await transporter.sendMail({
      from: `"iboproapp.tv Orders" <${process.env.SMTP_USER}>`,
      to: toEmail,
      subject: `New IPTV order – ${planLabel} – ${name}`,
      replyTo: email,
      html: htmlBody,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Order email error:", err);
    return NextResponse.json(
      { error: "Unable to send email." },
      { status: 500 }
    );
  }
}
