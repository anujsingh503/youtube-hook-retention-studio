"use client";

import { useState } from "react";

function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (typeof window !== "undefined" && window.Razorpay) {
      return resolve(true);
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

export default function SubscribeButton({ userId }) {
  const [loading, setLoading] = useState(false);

  const handleSubscribe = async () => {
    try {
      if (!userId) {
        alert("User login session nahi mila, page refresh karke try karein.");
        return;
      }

      setLoading(true);
      const loaded = await loadRazorpayScript();
      if (!loaded) {
        alert("Razorpay checkout load nahi ho paaya.");
        return;
      }

      const res = await fetch("/api/razorpay/create-subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          planId: "plan_U78Mqusmw9r6jJ",
          userId: userId,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.subscriptionId) {
        alert(data.error || "Subscription create nahi ho paaya.");
        return;
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        subscription_id: data.subscriptionId,
        name: "YouTube Growth SaaS",
        description: "Pro Plan Subscription",
        handler: function (response) {
          console.log("Payment Success:", response);
          alert("Subscription payment successful!");
        },
        theme: {
          color: "#0055cc",
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      alert("Kuch galat hua, dobara try karein.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleSubscribe}
      disabled={loading}
      style={{
        padding: "8px 14px",
        cursor: loading ? "not-allowed" : "pointer",
        borderRadius: 6,
        border: "1px solid #b8d4ff",
        background: "#e8f1ff",
        color: "#0044aa",
        fontWeight: 500,
        opacity: loading ? 0.65 : 1,
      }}
    >
      {loading ? "Processing..." : "Upgrade to Pro"}
    </button>
  );
}