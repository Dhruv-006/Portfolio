import { NextRequest, NextResponse } from 'next/server';
import { contactFormSchema, validateContactForm } from '@/lib/validation';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const validation = validateContactForm(body);
    if (!validation.success) {
      return NextResponse.json(
        { success: false, message: 'Validation failed', errors: validation.error.issues },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = validation.data;

    // In a real application, you would:
    // 1. Send email via a service like Resend, SendGrid, or Nodemailer
    // 2. Store in a database
    // 3. Add rate limiting
    // 4. Add honeypot/spam protection

    // Example with Resend (requires RESEND_API_KEY environment variable):
    /*
    const { Resend } = await import('resend');
    const resend = new Resend(process.env.RESEND_API_KEY);

    await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>',
      to: ['dhruv.tapaniya@example.com'],
      subject: `Portfolio Contact: ${subject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong></p>
        <p>${message.replace(/\n/g, '<br>')}</p>
      `,
    });
    */

    // Simulate processing delay
    await new Promise(resolve => setTimeout(resolve, 500));

    console.log('Contact form submission:', { name, email, subject, message: message.substring(0, 100) + '...' });

    return NextResponse.json(
      { success: true, message: 'Message sent successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Contact form error:', error);
    return NextResponse.json(
      { success: false, message: 'Internal server error' },
      { status: 500 }
    );
  }
}