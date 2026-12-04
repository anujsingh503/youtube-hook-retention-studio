"use client";

import { useState } from "react";
import { PLANS } from "@/lib/plans";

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

export default function SubscribeButton({ userId, userEmail }) {
  const usdEnabled = process.env.NEXT_PUBLIC_ENABLE_USD === "true";
  const [currency, setCurrency] = useState("INR");
  const [selectedPlanKey, setSelectedPlanKey] = useState("monthly_inr");
  const [loading, setLoading] = useState(false);

  const planKeys =
    currency === "USD" && usdEnabled
      ? ["monthly_usd"]
      : ["weekly_inr", "15d_inr", "monthly_inr"];

  const activePlan = PLANS[selectedPlanKey] || PLANS.monthly_inr;

  const handleCurrencyToggle = (nextCurrency) => {
    setCurrency(nextCurrency);
    if (nextCurrency === "USD") {
      setSelectedPlanKey("monthly_usd");
    } else if (selectedPlanKey === "monthly_usd") {
      setSelectedPlanKey("monthly_inr");
    }
  };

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
          planKey: activePlan.key,
          planId: activePlan.planId,
          userId,
          userEmail,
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
        description: `${activePlan.label} (${activePlan.intervalLabel})`,
        prefill: userEmail ? { email: userEmail } : undefined,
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
    <div style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%" }}>
      {usdEnabled && (
        <div style={{ display: "flex", gap: 8 }}>
          <button
            type="button"
            onClick={() => handleCurrencyToggle("INR")}
            style={{
              padding: "5px 10px",
              borderRadius: 6,
              border: "1px solid #cbd5e1",
              background: currency === "INR" ? "#0f172a" : "#ffffff",
              color: currency === "INR" ? "#ffffff" : "#0f172a",
              fontSize: 12,
              cursor: "pointer",
            }}
          >
            INR (₹)
          </button>
          <button
            type="button"
            onClick={() => handleCurrencyToggle("USD")}
            style={{
              padding: "5px 10px",
              borderRadius: 6,
              border: "1px solid #cbd5e1",
              background: currency === "USD" ? "#0f172a" : "#ffffff",
              color: currency === "USD" ? "#ffffff" : "#0f172a",
              fontSize: 12,
              cursor: "pointer",
            }}
          >
            USD ($)
          </button>
        </div>
      )}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))",
          gap: 8,
        }}
      >
        {planKeys.map((key) => {
          const plan = PLANS[key];
          const isSelected = activePlan.key === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => setSelectedPlanKey(key)}
              style={{
                padding: "8px 10px",
                borderRadius: 6,
                textAlign: "left",
                cursor: "pointer",
                border: isSelected ? "1.5px solid #0055cc" : "1px solid #cbd5e1",
                background: isSelected ? "#f0f6ff" : "#ffffff",
                color: "#0f172a",
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 600 }}>{plan.label}</div>
              <div style={{ fontSize: 11, color: "#64748b" }}>
                {plan.intervalLabel}
              </div>
              <div style={{ fontSize: 14, fontWeight: 700, marginTop: 4 }}>
                {plan.symbol}
                {plan.amount}
              </div>
            </button>
          );
        })}
      </div>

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
        {loading
          ? "Processing..."
          : `Upgrade (${activePlan.symbol}${activePlan.amount} / ${activePlan.label})`}
      </button>
    </div>
  );
}