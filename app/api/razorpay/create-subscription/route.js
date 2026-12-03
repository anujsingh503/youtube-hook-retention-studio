import { NextResponse } from "next/server";
import Razorpay from "razorpay";

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export async function POST(req) {
  try {
    const body = await req.json().catch(() => ({}));
    const planId =
      body.planId || process.env.RAZORPAY_PLAN_ID || "plan_U78Mqusmw9r6jJ";
    const userId = body.userId || null;

    if (!userId) {
      return NextResponse.json(
        { error: "User ID is required to create subscription" },
        { status: 400 }
      );
    }

    const subscription = await razorpay.subscriptions.create({
      plan_id: planId,
      total_count: 12,
      quantity: 1,
      customer_notify: 1,
      notes: {
        userId: userId,
      },
    });

    return NextResponse.json({
      subscriptionId: subscription.id,
      status: subscription.status,
    });
  } catch (error) {
    console.error("Error creating subscription:", error);
    return NextResponse.json(
      { error: "Failed to create Razorpay subscription" },
      { status: 500 }
    );
  }
}