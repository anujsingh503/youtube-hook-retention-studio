export const metadata = {
  title: "Privacy Policy | YouTube Hook & Retention Studio",
};

export default function PrivacyPolicyPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-14 text-slate-200 space-y-6">
      <h1 className="text-3xl font-bold text-white">Privacy Policy</h1>
      <p className="text-sm text-slate-400">Last updated: December 2026</p>

      <section className="space-y-2 text-slate-300 leading-relaxed">
        <h2 className="text-xl font-semibold text-white">1. Information We Collect</h2>
        <p>
          We collect your account email address for authentication, basic profile and subscription status, and the
          YouTube video scripts or transcripts you submit for AI retention analysis.
        </p>
      </section>

      <section className="space-y-2 text-slate-300 leading-relaxed">
        <h2 className="text-xl font-semibold text-white">2. How We Use Your Information</h2>
        <p>
          Your information is used strictly to generate hook scores, rewritten hooks, title ideas, and Shorts clips,
          manage your Free or Pro subscription plan, and provide customer support. We do not sell your personal data
          or video scripts to third parties.
        </p>
      </section>

      <section className="space-y-2 text-slate-300 leading-relaxed">
        <h2 className="text-xl font-semibold text-white">3. Payments & Third-Party Services</h2>
        <p>
          Subscription payments are processed securely through Razorpay. We do not store your card, UPI, or bank
          credentials on our servers. Authentication and database storage are powered by Supabase, and AI analysis is
          processed via Google Gemini APIs.
        </p>
      </section>

      <section className="space-y-2 text-slate-300 leading-relaxed">
        <h2 className="text-xl font-semibold text-white">4. Contact</h2>
        <p>
          For any privacy-related requests or data deletion inquiries, contact us at{" "}
          <span className="text-white font-medium">anujs503@gmail.com</span>.
        </p>
      </section>
    </main>
  );
}