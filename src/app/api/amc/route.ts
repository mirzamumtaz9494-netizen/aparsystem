import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { escapeHtml, sendNotificationEmail } from '@/lib/mailer';

export async function GET() {
  const inquiries = db.getAMCInquiries();
  return NextResponse.json(inquiries);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.companyName || !body.contactPerson || !body.phone) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const inquiry = db.createAMCInquiry({
      companyName: body.companyName,
      contactPerson: body.contactPerson,
      email: body.email || '',
      phone: body.phone,
      location: body.location || '',
      systemCount: Number(body.systemCount) || 10,
      plan: body.plan || 'Business Pro'
    });

    const emailResult = await sendNotificationEmail({
      subject: `[Apar System] Corporate AMC Proposal Request — ${inquiry.companyName} (${inquiry.systemCount} Units)`,
      replyTo: inquiry.email || undefined,
      text: [
        `New Corporate AMC Proposal Request`,
        `Company: ${inquiry.companyName}`,
        `Contact Person: ${inquiry.contactPerson}`,
        `Phone: ${inquiry.phone}`,
        `Work Email: ${inquiry.email || 'Not provided'}`,
        `Location: ${inquiry.location || 'Not provided'}`,
        `Plan Selected: ${inquiry.plan}`,
        `Total Systems: ${inquiry.systemCount} Units`
      ].join('\n'),
      html: `
        <h2>New Corporate AMC Proposal Request</h2>
        <p><strong>Company:</strong> ${escapeHtml(inquiry.companyName)}</p>
        <p><strong>Contact Person:</strong> ${escapeHtml(inquiry.contactPerson)}</p>
        <p><strong>Phone:</strong> <a href="tel:${escapeHtml(inquiry.phone)}">${escapeHtml(inquiry.phone)}</a></p>
        <p><strong>Work Email:</strong> ${escapeHtml(inquiry.email || 'Not provided')}</p>
        <p><strong>Office Location:</strong> ${escapeHtml(inquiry.location || 'Not provided')}</p>
        <p><strong>Selected AMC Plan:</strong> ${escapeHtml(inquiry.plan)}</p>
        <p><strong>System Count:</strong> ${escapeHtml(inquiry.systemCount)} Units</p>
      `
    });

    return NextResponse.json({ ...inquiry, emailResult }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to record inquiry', details: String(error) }, { status: 500 });
  }
}
