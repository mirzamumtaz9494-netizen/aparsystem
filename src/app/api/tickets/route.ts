import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');

  if (query) {
    const ticket = db.getTicketById(query);
    if (!ticket) {
      return NextResponse.json({ error: 'Ticket not found' }, { status: 404 });
    }
    return NextResponse.json(ticket);
  }

  const tickets = db.getTickets();
  return NextResponse.json(tickets);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    // Basic validation
    if (!body.customerName || !body.customerPhone || !body.deviceType || !body.issueCategory) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const ticket = db.createTicket({
      customerName: body.customerName,
      customerPhone: body.customerPhone,
      customerEmail: body.customerEmail || '',
      serviceType: body.serviceType || 'WALK_IN',
      pickupAddress: body.pickupAddress,
      deviceType: body.deviceType,
      brand: body.brand || 'Generic',
      model: body.model || 'Unknown',
      serialNumber: body.serialNumber,
      issueCategory: body.issueCategory,
      problemDescription: body.problemDescription || 'Standard diagnosis needed',
      technicianAssigned: 'Assigned upon check-in',
      technicianNotes: 'Ticket created via online portal',
      costEstimate: body.costEstimate || 0,
      advancePaid: 0,
      estimatedDeliveryDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString()
    });

    return NextResponse.json(ticket, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to create ticket', details: String(error) }, { status: 500 });
  }
}
