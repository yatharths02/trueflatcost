import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsedAmount = Number(process.env.NEXT_PUBLIC_PRO_REPORT_PRICE_INR || 99);
    const amountInr = Number.isInteger(parsedAmount) && parsedAmount >= 1 && parsedAmount <= 100000
      ? parsedAmount
      : 99;
    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;

    if (!keyId || !keySecret || keyId.includes('xxxxx')) {
      return NextResponse.json({
        demo: true,
        orderId: `order_demo_${Date.now()}`,
        amountInr,
        currency: 'INR',
      });
    }

    const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
    const order = await razorpay.orders.create({
      amount: amountInr * 100,
      currency: 'INR',
      receipt: `audit_${Date.now()}`,
      notes: { zoneId: String(body.zoneId || ''), basePriceL: String(body.basePriceL || '') },
    });

    return NextResponse.json({ demo: false, orderId: order.id, amountInr, currency: 'INR' });
  } catch (err) {
    return NextResponse.json({ error: 'Order creation failed' }, { status: 500 });
  }
}
