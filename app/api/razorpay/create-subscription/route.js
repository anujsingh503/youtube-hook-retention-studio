import { NextResponse } from "next/server";
import { getRazorpayPlanId, PLANS } from "@/lib/plans";

export async function POST(req) {
  try {
    const body = await req.json();
    const { planKey, userId, userEmail } = body;

    if (!planKey || !PLANS[planKey]) {
      return NextResponse.json(
        { error: "Invalid plan selected" },
        { status: 400 }
      );
    }

    if (
      PLANS[planKey].internationalOnly &&
      process.env.NEXT_PUBLIC_ENABLE_USD !== "true"
    ) {
      return NextResponse.json(
        { error: "International USD plan is currently unavailable" },
        { status: 400 }
      );
    }

    const planId = getRazorpayPlanId(planKey);
    const keyId = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    const basicAuth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");

    const rzRes = await fetch("https://api.razorpay.com/v1/subscriptions", {
      method: "POST",
      headers: {
        Authorization: `Basic ${basicAuth}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        plan_id: planId,
        total_count: 120,
        quantity: 1,
        customer_notify: 1,
        notes: {
          user_id: userId,
          user_email: userEmail || "",
          plan_key: planKey,
        },
      }),
    });

    const subscription = await rzRes.json();

    if (!rzRes.ok) {
      return NextResponse.json(
        {
          error:
            subscription?.error?.description || "Failed to create subscription",
        },
        { status: rzRes.status }
      );
    }

    return NextResponse.json({
      subscriptionId: subscription.id,
      planKey,
      amount: PLANS[planKey].amount,
      currency: PLANS[planKey].currency,
      keyId,
    });
  } catch (err) {
    return NextResponse.json(
      { error: err?.message || "Internal server error" },
      { status: 500 }
    );
  }
}