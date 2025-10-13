// app/api/send-email/route.ts
import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const emailTo = searchParams.get('emailTo');
  const subject = searchParams.get('subject');
  const content = searchParams.get('content');

  if (!emailTo || !subject || !content) {
    return NextResponse.json(
      { status: false, msg: 'Missing required query parameters: emailTo, subject, content' },
      { status: 400 }
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: process.env.Google_email,
        pass: process.env.Google_password,
      },
    });

    const mailOptions = {
      from: process.env.Google_email,
      to: emailTo,
      subject: subject,
      text: content,
    };

    await transporter.sendMail(mailOptions);
    console.log('Message sent successfully!');

    return NextResponse.json(
      { status: true, msg: 'Email sent successfully!' },
      { status: 200 }
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { status: false, msg: 'Failed to send email.' },
      { status: 500 }
    );
  }
}