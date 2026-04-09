import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  const { name, email, phone, message, inquiryType } = await req.json();

  if (!name || !email || !message || !inquiryType) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 400 }
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 465),
      secure: true,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    const html = `
      <div style="font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; font-size: 16px; color: #000; background: #fff; max-width: 600px; margin: auto; padding: 30px; border: 1px solid #ddd; border-radius: 6px;">
        <header style="text-align: center; margin-bottom: 30px;">
          <img src="${
            process.env.ART_HEIGHTS_LOGO
          }" alt="Art Heights Real Estate LLC" style="width: 130px; height: auto; filter: grayscale(100%) brightness(0);"/>
          <h2 style="font-weight: 700; margin-top: 15px; color: #000;">New Client Inquiry Received</h2>
          <hr style="border: none; border-top: 2px solid #000; margin: 20px 0;" />
        </header>

        <p>Dear Team,</p>
        <p>You have received a new enquiry through the <strong>Art Heights Real Estate</strong> website contact form. Details are as follows:</p>

        <table cellpadding="8" cellspacing="0" style="width: 100%; border-collapse: collapse; margin-top: 25px; margin-bottom: 25px;">
          <tbody>
            <tr style="background-color: #f9f9f9;">
              <td style="font-weight: 600; width: 140px; border: 1px solid #ddd;">Full Name:</td>
              <td style="border: 1px solid #ddd;">${name}</td>
            </tr>
            <tr>
              <td style="font-weight: 600; border: 1px solid #ddd;">Email Address:</td>
              <td style="border: 1px solid #ddd;"><a href="mailto:${email}" style="color: #000; text-decoration: underline;">${email}</a></td>
            </tr>
            <tr style="background-color: #f9f9f9;">
              <td style="font-weight: 600; border: 1px solid #ddd;">Phone Number:</td>
              <td style="border: 1px solid #ddd;">${phone || "N/A"}</td>
            </tr>
            <tr>
              <td style="font-weight: 600; border: 1px solid #ddd;">Inquiry Type:</td>
              <td style="border: 1px solid #ddd;">${inquiryType}</td>
            </tr>
            <tr style="background-color: #f9f9f9;">
              <td style="font-weight: 600; border: 1px solid #ddd;">Message:</td>
              <td style="border: 1px solid #ddd;">${message.replace(
                /\n/g,
                "<br />"
              )}</td>
            </tr>
          </tbody>
        </table>

        <p>Please contact the client at your earliest convenience.</p>

        <footer style="border-top: 1px solid #ddd; margin-top: 40px; padding-top: 20px; font-size: 14px; color: #000; display: flex; align-items: center; gap: 15px;">
          <img src="https://art-heights-rebrand.vercel.app/images/image.png" alt="Art Heights Logo" style="width: 80px; height: auto; filter: grayscale(100%) brightness(0);"/>
          <div>
            <strong style="font-size: 16px; color: #000;">Art Heights Real Estate LLC</strong><br />
            Al Ameri Building - Barsha Heights - Dubai, UAE<br />
            <a href="tel:(04)8340786" style="color: #000; text-decoration: underline;">(04) 834 0786</a> | 
            <a href="mailto:info@art-heights.com" style="color: #000; text-decoration: underline;">info@art-heights.com</a><br />
            <span>Mon - Sat: 9:00 AM - 8:00 PM</span>
          </div>
        </footer>
      </div>
    `;

    const text = `
New enquiry received via the contact form:

Full Name: ${name}
Email Address: ${email}
Phone Number: ${phone || "N/A"}
Inquiry Type: ${inquiryType}
Message:
${message}

Please respond to the client at your earliest convenience.

Art Heights Real Estate LLC
Al Ameri Building - Barsha Heights - Dubai, UAE
(04) 834 0786 | info@art-heights.com
Mon - Sat: 9:00 AM - 8:00 PM
    `.trim();

    await transporter.sendMail({
      from: `"Contact Form" <${process.env.SMTP_USER}>`,
      to: process.env.TO_USER || "rajan@art-heights.com",
      subject: `Important: New ${inquiryType} Inquiry from ${name}`,
      html,
      text,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Email sending error:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
