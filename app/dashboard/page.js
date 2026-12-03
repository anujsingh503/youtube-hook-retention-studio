"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getBrowserSupabase } from "@/lib/supabase";
import SubscribeButton from "@/components/SubscribeButton";

export default function DashboardPage() {
  const router = useRouter();
  const supabase = getBrowserSupabase();

  const [session, setSession] = useState(null);
  const [niche, setNiche] = useState("Tech & AI");
  const [script, setScript] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [reportId, setReportId] = useState(null);
  const [remaining, setRemaining] = useState(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        router.push("/login");
      } else {
        setSession(data.session);
      }
    });
  }, [router, supabase]);

  async function handleAnalyze(e) {
    e.preventDefault();
    if (!session?.access_token) return;

    setLoading(true);
    setError("");
    setResult(null);
    setReportId(null);

    try {
      const res = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ niche, script }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Analysis failed.");
      }

      setResult(data.analysis);
      setReportId(data.reportId || null);
      setRemaining(data.remainingFreeCredits ?? data.remainingFreeToday ?? null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
    router.push("/login");
  }

  if (!session) {
    return <p style={{ padding: 24 }}>Loading session...</p>;
  }

  return (
    <main style={{ maxWidth: 820, margin: "30px auto", padding: 20 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12,
          flexWrap: "wrap",
        }}
      >
        <div>
          <Link href="/" style={{ fontSize: 13, color: "#0055cc", textDecoration: "none" }}>
            ← Home
          </Link>
          <h2 style={{ margin: "4px 0" }}>YouTube Hook & Retention Studio</h2>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <SubscribeButton userId={session.user.id} />
          <button
            onClick={handleLogout}
            style={{
              padding: "8px 14px",
              cursor: "pointer",
              borderRadius: 6,
              border: "1px solid #b8d4ff",
              background: "#e8f1ff",
              color: "#0044aa",
              fontWeight: 500,
            }}
          >
            Logout
          </button>
        </div>
      </div>

      <p style={{ color: "#555" }}>
        User: {session.user.email}{" "}
        {remaining !== null && `| Free trial credits left: ${remaining}`}
      </p>

      <form
        onSubmit={handleAnalyze}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
          background: "#fff",
          padding: 20,
          borderRadius: 8,
          border: "1px solid #e5e5e5",
        }}
      >
        <input
          type="text"
          value={niche}
          onChange={(e) => setNiche(e.target.value)}
          placeholder="Channel Niche (e.g., Finance, Gaming, Education)"
          style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc" }}
        />
        <textarea
          rows={8}
          required
          value={script}
          onChange={(e) => setScript(e.target.value)}
          placeholder="Paste your video script, bullet points, or rough transcript here (max 15,000 chars)..."
          style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc" }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: 12,
            cursor: "pointer",
            background: "#0055cc",
            color: "#fff",
            border: "none",
            borderRadius: 6,
            fontWeight: 600,
          }}
        >
          {loading ? "Analyzing script..." : "Analyze Script"}
        </button>
      </form>

      {error && <p style={{ color: "crimson", marginTop: 14 }}>{error}</p>}

      {result && (
        <section
          style={{
            marginTop: 24,
            background: "#fff",
            padding: 20,
            borderRadius: 8,
            border: "1px solid #e5e5e5",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: 10,
            }}
          >
            <h3 style={{ margin: 0 }}>Hook Score: {result.hook_score}/100</h3>
            {reportId && (
              <Link href={`/report/${reportId}`} style={{ color: "#0055cc", fontWeight: 600 }}>
                Shareable Report Link →
              </Link>
            )}
          </div>

          <h4>Drop-Off Risks (First 30 Sec)</h4>
          <ul>
            {(result.drop_off_risks || []).map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>

          <h4>Rewritten Hooks</h4>
          <ul>
            {(result.rewritten_hooks || []).map((h, i) => (
              <li key={i}>
                <strong>{h.style}:</strong> {h.hook}
              </li>
            ))}
          </ul>

          <h4>Title Ideas</h4>
          <ul>
            {(result.title_ideas || []).map((t, i) => (
              <li key={i}>{t}</li>
            ))}
          </ul>

          <h4>Shorts Clips Ideas</h4>
          <ul>
            {(result.shorts_clips || []).map((c, i) => (
              <li key={i}>
                <strong>{c.clip_title}:</strong> {c.lines} <em>({c.caption})</em>
              </li>
            ))}
          </ul>
        </section>
      )}
    </main>
  );
}