import Link from "next/link";

export default function HomePage() {
  return (
    <main style={{ maxWidth: 860, margin: "0 auto", padding: "48px 20px" }}>
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 48,
        }}
      >
        <strong>Hook & Retention Studio</strong>
        <div style={{ display: "flex", gap: 12 }}>
          <Link
            href="/login"
            style={{
              padding: "8px 16px",
              textDecoration: "none",
              background: "#e8f1ff",
              color: "#0044aa",
              border: "1px solid #b8d4ff",
              borderRadius: 6,
              fontWeight: 500,
            }}
          >
            Login
          </Link>
          <Link
            href="/dashboard"
            style={{
              padding: "8px 16px",
              textDecoration: "none",
              background: "#111",
              color: "#fff",
              borderRadius: 6,
            }}
          >
            Open Studio
          </Link>
        </div>
      </nav>

      <section style={{ textAlign: "center", padding: "24px 0 48px" }}>
        <h1 style={{ fontSize: "2.4rem", lineHeight: 1.2, marginBottom: 16 }}>
          Stop Viewers From Clicking Away in the First 30 Seconds
        </h1>
        <p style={{ fontSize: "1.1rem", color: "#444", maxWidth: 640, margin: "0 auto 28px" }}>
          Paste your YouTube script or transcript to get a Hook Score, drop-off warnings, rewritten openings, high-CTR titles, and Shorts clip ideas.
        </p>
        <Link
          href="/dashboard"
          style={{
            display: "inline-block",
            padding: "14px 28px",
            background: "#0055cc",
            color: "#fff",
            textDecoration: "none",
            borderRadius: 8,
            fontWeight: 600,
          }}
        >
          Start Free Analysis →
        </Link>
      </section>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: 16,
        }}
      >
        <div style={{ background: "#fff", padding: 20, borderRadius: 8, border: "1px solid #e5e5e5" }}>
          <h3>1. Hook & Retention Audit</h3>
          <p style={{ color: "#555", fontSize: 14 }}>
            Spots slow intros and gives rewritten hooks using curiosity, bold claims, and relatable mistakes.
          </p>
        </div>
        <div style={{ background: "#fff", padding: 20, borderRadius: 8, border: "1px solid #e5e5e5" }}>
          <h3>2. High-CTR Title Ideas</h3>
          <p style={{ color: "#555", fontSize: 14 }}>
            Generates clickable titles aligned with your opening promise so viewers stay after clicking.
          </p>
        </div>
        <div style={{ background: "#fff", padding: 20, borderRadius: 8, border: "1px solid #e5e5e5" }}>
          <h3>3. Shorts & Shareable Report</h3>
          <p style={{ color: "#555", fontSize: 14 }}>
            Extracts punchy lines for Shorts and creates a shareable report link for your team or audience.
          </p>
        </div>
      </section>
    </main>
  );
}