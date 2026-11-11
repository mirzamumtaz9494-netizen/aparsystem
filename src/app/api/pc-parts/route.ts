import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { PCPart } from '@/lib/types';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get('type') as PCPart['type'] | undefined;

  const parts = db.getPCParts(type);
  return NextResponse.json(parts);
}
