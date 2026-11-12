import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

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

    return NextResponse.json({ 
      success: true, 
      message: 'Inquiry received. Our team will contact you soon.',
      inquiry 
    }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to record service inquiry', details: String(error) }, { status: 500 });
  }
}
