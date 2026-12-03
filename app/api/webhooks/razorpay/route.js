import { NextResponse } from "next/server";
import crypto from "crypto";
import { createClient } from "@supabase/supabase-js";

const supabaseAdmin = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
);

function verifyRazorpaySignature(rawBody, signature, secret) {
  if (!signature || !secret) return false;
  const expectedSignature = crypto
    .createHmac("sha256", secret)
    .update(rawBody)
    .digest("hex");

  const sigBuffer = Buffer.from(signature);
  const expBuffer = Buffer.from(expectedSignature);
  if (sigBuffer.length !== expBuffer.length) return false;

  return crypto.timingSafeEqual(sigBuffer, expBuffer);
}

export async function POST(req) {
  try {
    const rawBody = await req.text();
    const signature = req.headers.get("x-razorpay-signature");
    const secret = process.env.RAZORPAY_WEBHOOK_SECRET;

    const isValid = verifyRazorpaySignature(rawBody, signature, secret);
    if (!isValid) {
      return NextResponse.json(
        { error: "Invalid webhook signature" },
        { status: 400 }
      );
    }

    const eventPayload = JSON.parse(rawBody);
    const event = eventPayload.event;
    const subscription = eventPayload?.payload?.subscription?.entity;

    if (!subscription) {
      return NextResponse.json({ received: true });
    }

    const subscriptionId = subscription.id;
    const userId = subscription.notes?.userId;

    if (!userId) {
      console.warn("Webhook received without notes.userId:", subscriptionId);
      return NextResponse.json({ received: true });
    }

    if (event === "subscription.activated" || event === "subscription.charged") {
      const { error } = await supabaseAdmin
        .from("profiles")
        .update({
          plan: "pro",
          razorpay_subscription_id: subscriptionId,
          subscription_status: "active",
        })
        .eq("id", userId);

      if (error) {
        console.error("Supabase Pro update failed:", error);
        return NextResponse.json({ error: "Database update failed" }, { status: 500 });
      }
    } else if (
      event === "subscription.cancelled" ||
      event === "subscription.halted" ||
      event === "subscription.expired"
    ) {
      const nextStatus =
        event === "subscription.cancelled"
          ? "cancelled"
          : event === "subscription.halted"
          ? "halted"
          : "expired";

      const { error } = await supabaseAdmin
        .from("profiles")
        .update({
          plan: "free",
          razorpay_subscription_id: subscriptionId,
          subscription_status: nextStatus,
        })
        .eq("id", userId);

      if (error) {
        console.error("Supabase downgrade update failed:", error);
        return NextResponse.json({ error: "Database update failed" }, { status: 500 });
      }
    }

    return NextResponse.json({ received: true });
  } catch (err) {
    console.error("Webhook handler error:", err);
    return NextResponse.json(
      { error: "Webhook processing failed" },
      { status: 500 }
    );
  }
}