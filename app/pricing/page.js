import Link from "next/link";

export const metadata = {
  title: "Pricing | YouTube Hook & Retention Studio",
};

export default function PricingPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-14 text-slate-200">
      <div className="text-center space-y-3 mb-12">
        <h1 className="text-3xl md:text-4xl font-bold text-white">Simple, Transparent Pricing</h1>
        <p className="text-slate-400">Start free, upgrade to Pro when you need unlimited script analyses.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-white">Free Plan</h2>
            <p className="text-3xl font-bold text-white">
              ₹0 <span className="text-sm font-normal text-slate-400">/ lifetime</span>
            </p>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>• 2 free script analyses</li>
              <li>• Hook score & drop-off risk insights</li>
              <li>• 3 rewritten hook styles</li>
              <li>• 5 YouTube title ideas & Shorts clips</li>
            </ul>
          </div>
          <Link
            href="/dashboard"
            className="mt-6 block text-center rounded-lg border border-slate-700 py-2.5 text-sm font-medium text-white hover:bg-slate-800 transition-colors"
          >
            Get Started Free
          </Link>
        </div>

        <div className="rounded-2xl border border-indigo-500/60 bg-slate-900 p-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-white">Pro Plan</h2>
            <p className="text-3xl font-bold text-white">
              ₹[PRO_PRICE_INR] <span className="text-sm font-normal text-slate-400">/ month</span>
            </p>
            <ul className="space-y-2 text-sm text-slate-300">
              <li>• Unlimited script analyses</li>
              <li>• Hindi, Hinglish & English script support</li>
              <li>• Full hook rewrites, titles & Shorts extraction</li>
              <li>• Priority processing & full report history</li>
            </ul>
          </div>
          <Link
            href="/dashboard"
            className="mt-6 block text-center rounded-lg bg-indigo-600 py-2.5 text-sm font-medium text-white hover:bg-indigo-500 transition-colors"
          >
            Upgrade to Pro
          </Link>
        </div>
      </div>
    </main>
  );
}