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
  const [isMobile, setIsMobile] = useState(false);
  const [niche, setNiche] = useState("Tech & AI");
  const [script, setScript] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState(null);
  const [reportId, setReportId] = useState(null);
  const [remaining, setRemaining] = useState(null);

  useEffect(() => {
    function checkScreen() {
      setIsMobile(window.innerWidth < 820);
    }
    checkScreen();
    window.addEventListener("resize", checkScreen);
    return () => window.removeEventListener("resize", checkScreen);
  }, []);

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
    <div
      style={{
        minHeight: "100vh",
        background: "#eef3f8",
        color: "#111827",
        overflowX: "hidden",
        width: "100%",
      }}
    >
      {/* Top Header Bar */}
      <header
        style={{
          background: "#f8fafc",
          borderBottom: "1px solid #dbe3ec",
          padding: isMobile ? "12px" : "14px 24px",
        }}
      >
        <div
          style={{
            maxWidth: 1120,
            margin: "0 auto",
            display: "flex",
            flexDirection: isMobile ? "column" : "row",
            justifyContent: "space-between",
            alignItems: isMobile ? "stretch" : "center",
            gap: isMobile ? 10 : 16,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: isMobile ? "space-between" : "flex-start",
              gap: 10,
              flexWrap: "wrap",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <Link
                href="/"
                style={{
                  padding: "7px 12px",
                  background: "#1d4ed8",
                  color: "#fff",
                  textDecoration: "none",
                  borderRadius: 8,
                  fontSize: 13.5,
                  fontWeight: 600,
                }}
              >
                ← Home
              </Link>
              <h2 style={{ margin: 0, fontSize: isMobile ? "1rem" : "1.2rem", fontWeight: 700 }}>
                YouTube Hook & Retention Studio
              </h2>
            </div>

            {isMobile && (
              <button
                onClick={handleLogout}
                style={{
                  padding: "7px 12px",
                  cursor: "pointer",
                  borderRadius: 8,
                  border: "1px solid #1d4ed8",
                  background: "#1d4ed8",
                  color: "#fff",
                  fontWeight: 600,
                  fontSize: 13,
                }}
              >
                Logout
              </button>
            )}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: isMobile ? "space-between" : "flex-end",
              gap: 12,
              flexWrap: "wrap",
            }}
          >
            <span
              style={{
                fontSize: isMobile ? 12.5 : 13.5,
                color: "#374151",
                wordBreak: "break-all",
              }}
            >
              User: {session.user.email}
              {remaining !== null && ` | Free trial credits left: ${remaining}`}
            </span>

            {!isMobile && (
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
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main
        style={{
          maxWidth: 1120,
          margin: isMobile ? "16px auto" : "28px auto",
          padding: isMobile ? "0 12px 28px" : "0 20px 32px",
          boxSizing: "border-box",
          width: "100%",
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: isMobile ? "1fr" : "minmax(0, 1.75fr) minmax(300px, 1fr)",
            gap: isMobile ? 16 : 24,
            alignItems: "start",
            width: "100%",
          }}
        >
          {/* Left Column: Script Analyzer */}
          <div style={{ display: "flex", flexDirection: "column", minWidth: 0, width: "100%" }}>
            <form
              onSubmit={handleAnalyze}
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 14,
                background: "#fff",
                padding: isMobile ? 16 : 20,
                borderRadius: 12,
                border: "1px solid #e2e8f0",
                boxShadow: "0 2px 10px rgba(15, 23, 42, 0.04)",
                boxSizing: "border-box",
                width: "100%",
              }}
            >
              <div
                style={{
                  fontSize: isMobile ? 13.5 : 15,
                  fontWeight: 600,
                  color: "#111827",
                  wordBreak: "break-all",
                }}
              >
                User: {session.user.email}
              </div>

              <input
                type="text"
                value={niche}
                onChange={(e) => setNiche(e.target.value)}
                placeholder="Channel Niche (e.g., Finance, Gaming, Education)"
                style={{
                  width: "100%",
                  boxSizing: "border-box",
                  padding: "11px 13px",
                  borderRadius: 8,
                  border: "1px solid #cbd5e1",
                  fontSize: 14,
                }}
              />

              <textarea
                rows={isMobile ? 8 : 11}
                required
                value={script}
                onChange={(e) => setScript(e.target.value)}
                placeholder="Paste your video script, bullet points, or rough transcript here (max 15,000 chars)..."
                style={{
                  width: "100%",
                  boxSizing: "border-box",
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
                  width: "100%",
                  boxSizing: "border-box",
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
                  marginTop: 20,
                  background: "#fff",
                  padding: isMobile ? 16 : 22,
                  borderRadius: 12,
                  border: "1px solid #e2e8f0",
                  boxSizing: "border-box",
                  width: "100%",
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
              padding: isMobile ? 16 : "21px 18px",
              borderRadius: 12,
              border: "1px solid #e2e8f0",
              boxShadow: "0 2px 10px rgba(15, 23, 42, 0.04)",
              alignSelf: "start",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minWidth: 0,
              width: "100%",
              boxSizing: "border-box",
            }}
          >
            <SubscribeButton userId={session.user.id} userEmail={session.user.email} />
          </aside>
        </div>
      </main>
    </div>
  );
}