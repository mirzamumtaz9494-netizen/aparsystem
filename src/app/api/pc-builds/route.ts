import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { escapeHtml, sendNotificationEmail } from '@/lib/mailer';

export async function GET() {
  const builds = db.getPCBuildInquiries();
  return NextResponse.json(builds);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    if (!body.customerPhone || !Array.isArray(body.parts) || body.parts.length === 0) {
      return NextResponse.json(
        { error: 'Phone number and at least one selected component are required.' },
        { status: 400 }
      );
    }

    const build = db.createPCBuildInquiry({
      customerName: body.customerName || 'Customer',
      customerPhone: body.customerPhone,
      customerEmail: body.customerEmail || '',
      parts: body.parts,
      totalPrice: Number(body.totalPrice) || 0,
      estimatedWatts: Number(body.estimatedWatts) || 0
    });

    const partsText = build.parts
      .map(p => `- ${p.category}: ${p.name} (₹${Number(p.price).toLocaleString('en-IN')})`)
      .join('\n');

    const partsRows = build.parts
      .map(
        p =>
          `<tr><td style="padding:6px 10px;border:1px solid #e2e8f0;"><strong>${escapeHtml(p.category)}</strong></td><td style="padding:6px 10px;border:1px solid #e2e8f0;">${escapeHtml(p.name)}</td><td style="padding:6px 10px;border:1px solid #e2e8f0;text-align:right;">₹${Number(p.price).toLocaleString('en-IN')}</td></tr>`
      )
      .join('');

    const emailResult = await sendNotificationEmail({
      subject: `[Apar System] Custom PC Build Request — ₹${build.totalPrice.toLocaleString('en-IN')} (${build.customerName})`,
      replyTo: build.customerEmail || undefined,
      text: [
        `New Custom PC Build Request`,
        `Name: ${build.customerName}`,
        `Phone: ${build.customerPhone}`,
        `Email: ${build.customerEmail || 'Not provided'}`,
        `Estimated Total: ₹${build.totalPrice.toLocaleString('en-IN')}`,
        `Est. Power Draw: ${build.estimatedWatts}W`,
        ``,
        `Selected Components:`,
        partsText
      ].join('\n'),
      html: `
        <h2>New Custom PC Build Request</h2>
        <p><strong>Customer Name:</strong> ${escapeHtml(build.customerName)}</p>
        <p><strong>Phone:</strong> <a href="tel:${escapeHtml(build.customerPhone)}">${escapeHtml(build.customerPhone)}</a></p>
        <p><strong>Email:</strong> ${escapeHtml(build.customerEmail || 'Not provided')}</p>
        <p><strong>Estimated Total:</strong> ₹${build.totalPrice.toLocaleString('en-IN')} (Est. ${escapeHtml(build.estimatedWatts)}W)</p>
        <table style="border-collapse:collapse;width:100%;max-width:650px;margin-top:12px;">
          <thead>
            <tr style="background:#f8fafc;">
              <th style="padding:8px 10px;border:1px solid #e2e8f0;text-align:left;">Component</th>
              <th style="padding:8px 10px;border:1px solid #e2e8f0;text-align:left;">Model</th>
              <th style="padding:8px 10px;border:1px solid #e2e8f0;text-align:right;">Price</th>
            </tr>
          </thead>
          <tbody>${partsRows}</tbody>
        </table>
      `
    });

    return NextResponse.json({ success: true, build, emailResult }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to submit PC build', details: String(error) }, { status: 500 });
  }
}
