import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { escapeHtml, sendNotificationEmail } from '@/lib/mailer';

export async function GET() {
  const inquiries = db.getServiceInquiries();
  return NextResponse.json(inquiries);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.customerName || !body.customerPhone) {
      return NextResponse.json({ error: 'Customer name and phone number are required' }, { status: 400 });
    }

    if (body.serviceType === 'DOORSTEP_PICKUP' && !body.pickupAddress) {
      return NextResponse.json({ error: 'Doorstep pickup requires a valid address' }, { status: 400 });
    }

    const inquiry = db.createServiceInquiry({
      customerName: body.customerName,
      customerPhone: body.customerPhone,
      customerEmail: body.customerEmail || '',
      serviceType: body.serviceType || 'WALK_IN',
      pickupAddress: body.pickupAddress || '',
      deviceType: body.deviceType || 'Laptop',
      brand: body.brand || 'Dell',
      model: body.model || '',
      serialNumber: body.serialNumber || '',
      issueCategory: body.issueCategory || 'General Diagnosis',
      problemDescription: body.problemDescription || ''
    });

    const modeLabel =
      inquiry.serviceType === 'DOORSTEP_PICKUP'
        ? 'Doorstep Pickup & Delivery'
        : 'Walk-In to Service Center';

    const emailResult = await sendNotificationEmail({
      subject: `[Apar System] New Repair Request (${modeLabel}) — ${inquiry.customerName}`,
      replyTo: inquiry.customerEmail || undefined,
      text: [
        `New Diagnostic / Repair Request`,
        `Name: ${inquiry.customerName}`,
        `Phone: ${inquiry.customerPhone}`,
        `Email: ${inquiry.customerEmail || 'Not provided'}`,
        `Service Mode: ${modeLabel}`,
        inquiry.pickupAddress ? `Pickup Address: ${inquiry.pickupAddress}` : '',
        `Device: ${inquiry.brand} ${inquiry.deviceType} ${inquiry.model || ''}`,
        `Serial Number: ${inquiry.serialNumber || 'Not provided'}`,
        `Issue Category: ${inquiry.issueCategory}`,
        `Description: ${inquiry.problemDescription || 'Not provided'}`
      ]
        .filter(Boolean)
        .join('\n'),
      html: `
        <h2>New Diagnostic / Repair Request</h2>
        <p><strong>Service Mode:</strong> ${escapeHtml(modeLabel)}</p>
        <p><strong>Customer Name:</strong> ${escapeHtml(inquiry.customerName)}</p>
        <p><strong>Phone:</strong> <a href="tel:${escapeHtml(inquiry.customerPhone)}">${escapeHtml(inquiry.customerPhone)}</a></p>
        <p><strong>Email:</strong> ${escapeHtml(inquiry.customerEmail || 'Not provided')}</p>
        ${inquiry.pickupAddress ? `<p><strong>Pickup Address:</strong> ${escapeHtml(inquiry.pickupAddress)}</p>` : ''}
        <hr />
        <p><strong>Device:</strong> ${escapeHtml(inquiry.brand)} ${escapeHtml(inquiry.deviceType)} ${escapeHtml(inquiry.model || '')}</p>
        <p><strong>Serial Number:</strong> ${escapeHtml(inquiry.serialNumber || 'Not provided')}</p>
        <p><strong>Issue Category:</strong> ${escapeHtml(inquiry.issueCategory)}</p>
        <p><strong>Problem Description:</strong> ${escapeHtml(inquiry.problemDescription || 'Not provided')}</p>
      `
    });

    return NextResponse.json(
      {
        success: true,
        message: 'Inquiry received. Our team will contact you soon.',
        inquiry,
        emailResult
      },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json({ error: 'Failed to record service inquiry', details: String(error) }, { status: 500 });
  }
}
