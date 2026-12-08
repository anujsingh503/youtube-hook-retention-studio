export const metadata = {
  title: "Contact Us | YouTube Hook & Retention Studio",
};

export default function ContactPage() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-14 text-slate-200 space-y-6">
      <h1 className="text-3xl font-bold text-white">Contact Us</h1>
      <p className="text-slate-300 leading-relaxed">
        Have questions about our Pro plan, billing, or technical support? Reach out to us using the details below:
      </p>

      <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-6 space-y-3 text-slate-300">
        <p>
          <span className="text-white font-semibold"><b>Founder :</b></span> <b>Anuj Kumar Singh</b>
        </p>
        <p>
          <span className="text-white font-semibold">Business Name:</span> YouTube Hook & Retention Studio
        </p>
        <p>
          <span className="text-white font-semibold">Support Email:</span> anujs503@gmail.com
        </p>
        <p>
          <span className="text-white font-semibold">Support Phone No:</span> 9650304292
        </p>
        <p>
          <span className="text-white font-semibold">Operating Address:</span> Delhi, India
        </p>
        <p>
          <span className="text-white font-semibold">Response Time:</span> Within 24–48 business hours
        </p>
      </div>
    </main>
  );
}