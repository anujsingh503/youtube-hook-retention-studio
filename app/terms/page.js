export const metadata = {
  title: "Terms & Conditions | YouTube Hook & Retention Studio",
};

export default function TermsPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-14 text-slate-200 space-y-6">
      <h1 className="text-3xl font-bold text-white">Terms & Conditions</h1>
      <p className="text-sm text-slate-400">Last updated: December 2026</p>

      <section className="space-y-2 text-slate-300 leading-relaxed">
        <h2 className="text-xl font-semibold text-white">1. Acceptance of Terms</h2>
        <p>
          By accessing or using YouTube Hook & Retention Studio, you agree to be bound by these Terms & Conditions.
        </p>
      </section>

      <section className="space-y-2 text-slate-300 leading-relaxed">
        <h2 className="text-xl font-semibold text-white">2. Service Description</h2>
        <p>
          YouTube Hook & Retention Studio provides AI-powered script retention analysis, hook suggestions, title
          ideas, and short-form clip recommendations for content creators.
        </p>
      </section>

      <section className="space-y-2 text-slate-300 leading-relaxed">
        <h2 className="text-xl font-semibold text-white">3. Free & Pro Subscriptions</h2>
        <p>
          Free accounts include 2 lifetime script analyses. Pro subscriptions grant unlimited analyses for active
          subscribers and renew automatically on a monthly billing cycle until cancelled.
        </p>
      </section>

      <section className="space-y-2 text-slate-300 leading-relaxed">
        <h2 className="text-xl font-semibold text-white">4. Acceptable Use</h2>
        <p>
          You agree not to misuse the platform, attempt to bypass usage limits, or submit unlawful or infringing
          content.
        </p>
      </section>
    </main>
  );
}