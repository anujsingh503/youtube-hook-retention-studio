export const PLANS = {
  weekly_inr: {
    key: "weekly_inr",
    label: "Weekly",
    intervalLabel: "Every 1 Week",
    currency: "INR",
    symbol: "₹",
    amount: 199,
    envVarName: "RAZORPAY_PLAN_WEEKLY_INR",
  },
  "15d_inr": {
    key: "15d_inr",
    label: "15 Days",
    intervalLabel: "Every 15 Days",
    currency: "INR",
    symbol: "₹",
    amount: 299,
    envVarName: "RAZORPAY_PLAN_15D_INR",
  },
  monthly_inr: {
    key: "monthly_inr",
    label: "Monthly",
    intervalLabel: "Every 1 Month",
    currency: "INR",
    symbol: "₹",
    amount: 499,
    envVarName: "RAZORPAY_PLAN_MONTHLY_INR",
  },
  monthly_usd: {
    key: "monthly_usd",
    label: "Monthly (International)",
    intervalLabel: "Every 1 Month",
    currency: "USD",
    symbol: "$",
    amount: 12,
    envVarName: "RAZORPAY_PLAN_MONTHLY_USD",
    internationalOnly: true,
  },
};

export function getRazorpayPlanId(planKey) {
  const plan = PLANS[planKey];
  if (!plan) {
    throw new Error(`Invalid plan key: ${planKey}`);
  }
  const planId = process.env[plan.envVarName];
  if (!planId) {
    throw new Error(`Missing environment variable: ${plan.envVarName}`);
  }
  return planId;
}