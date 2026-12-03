export const metadata = {
  title: "Refund & Cancellation Policy | YouTube Hook & Retention Studio",
};

export default function RefundPolicyPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-14 text-slate-200 space-y-6">
      <h1 className="text-3xl font-bold text-white">Refund & Cancellation Policy</h1>
      <p className="text-sm text-slate-400">Last updated: December 2026</p>

      <section className="space-y-2 text-slate-300 leading-relaxed">
        <h2 className="text-xl font-semibold text-white">1. Subscription Cancellation</h2>
        <p>
          You may cancel your Pro monthly subscription at any time. Once cancelled, you will continue to retain Pro
          access until the end of your current billing cycle, and no further recurring charges will be billed.
        </p>
      </section>

      <section className="space-y-2 text-slate-300 leading-relaxed">
        <h2 className="text-xl font-semibold text-white">2. Refund Policy</h2>
        <p>
          Because YouTube Hook & Retention Studio provides instant digital AI analysis services, subscription fees are
          generally non-refundable once a billing cycle has started and Pro features have been accessed.
        </p>
        <p>
          However, if you were charged due to a technical error, duplicate billing, or did not receive Pro access
          after a successful payment, please contact us within 7 days of the transaction at{" "}
          <span className="text-white font-medium">anujs503@gmail</span> with your payment details, and we will
          review and process a refund within 5–7 business days if eligible.
        </p>
      </section>
    </main>
  );
}