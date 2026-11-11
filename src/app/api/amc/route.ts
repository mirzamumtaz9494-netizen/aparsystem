import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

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

    return NextResponse.json(inquiry, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to record inquiry', details: String(error) }, { status: 500 });
  }
}
