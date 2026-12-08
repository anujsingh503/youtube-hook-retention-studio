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
    <div style={{ minHeight: "100vh", background: "#eef3f8", color: "#111827" }}>
      {/* Top Header Bar */}
      <header
        style={{
          background: "#f8fafc",
          borderBottom: "1px solid #dbe3ec",
          padding: "14px 24px",
        }}
      >
        <div
          style={{
            maxWidth: 1120,
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
            <Link
              href="/"
              style={{
                padding: "8px 14px",
                background: "#1d4ed8",
                color: "#fff",
                textDecoration: "none",
                borderRadius: 8,
                fontSize: 14,
                fontWeight: 600,
              }}
            >
              ← Home
            </Link>
            <h2 style={{ margin: 0, fontSize: "1.2rem", fontWeight: 700 }}>
              YouTube Hook & Retention Studio
            </h2>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <span style={{ fontSize: 13.5, color: "#374151" }}>
              User: {session.user.email}
              {remaining !== null && ` | Free trial credits left: ${remaining}`}
            </span>
            <button
              onClick={handleLogout}
              style={{
                padding: "8px 16px",
                cursor: "pointer",
                borderRadius: 8,
                border: "1px solid #1d4ed8",
                background: "#1d4ed8",
                color: "#fff",
                fontWeight: 600,
                fontSize: 14,
              }}
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Two-Column Content */}
      <main style={{ maxWidth: 1120, margin: "28px auto", padding: "0 20px 32px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 1.75fr) minmax(300px, 1fr)",
            gap: 24,
            alignItems: "start",
          }}
        >
          {/* Left Column: Script Analyzer */}
          <div style={{ display: "flex", flexDirection: "column" }}>
            <form
              onSubmit={handleAnalyze}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 14,
                background: "#fff",
                padding: 20,
                borderRadius: 12,
                border: "1px solid #e2e8f0",
                boxShadow: "0 2px 10px rgba(15, 23, 42, 0.04)",
              }}
            >
              <div style={{ fontSize: 15, fontWeight: 600, color: "#111827" }}>
                User: {session.user.email}
              </div>

              <input
                type="text"
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                placeholder="Channel Niche (e.g., Finance, Gaming, Education)"
                style={{
                  padding: "11px 13px",
                  borderRadius: 8,
                  border: "1px solid #cbd5e1",
                  fontSize: 14,
                }}
              />

              <textarea
                rows={11}
                required
                value={script}
                onChange={(e) => setScript(e.target.value)}
                placeholder="Paste your video script, bullet points, or rough transcript here (max 15,000 chars)..."
                style={{
                  padding: "12px 13px",
                  borderRadius: 8,
                  border: "1px solid #cbd5e1",
                  fontSize: 14,
                  resize: "vertical",
                }}
              />

              <button
                type="submit"
                disabled={loading}
                style={{
                  padding: "12px 16px",
                  cursor: "pointer",
                  background: "#1d4ed8",
                  color: "#fff",
                  border: "none",
                  borderRadius: 8,
                  fontWeight: 600,
                  fontSize: 15,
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
                  padding: 22,
                  borderRadius: 12,
                  border: "1px solid #e2e8f0",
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
                    <Link
                      href={`/report/${reportId}`}
                      style={{ color: "#1d4ed8", fontWeight: 600 }}
                    >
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
          </div>

          {/* Right Sidebar: Equal-Height Plans Card */}
          <aside
            style={{
              background: "#fff",
              padding: "21px 18px",
              borderRadius: 12,
              border: "1px solid #e2e8f0",
              boxShadow: "0 2px 10px rgba(15, 23, 42, 0.04)",
              alignSelf: "start",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
            }}
          >
            <SubscribeButton userId={session.user.id} userEmail={session.user.email} />
          </aside>
        </div>
      </main>
    </div>
  );
}