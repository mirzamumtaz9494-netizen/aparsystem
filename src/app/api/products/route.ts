import { NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category') || undefined;
  const brand = searchParams.get('brand') || undefined;

  const products = db.getProducts(category, brand);
  return NextResponse.json(products);
}
