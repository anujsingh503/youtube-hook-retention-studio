import Link from "next/link";
import { getServerSupabase } from "@/lib/supabase";

export const dynamic = "force-dynamic";

export default async function ReportPage({ params }) {
  const { id } = await params;
  const supabase = getServerSupabase();

  const { data: report, error } = await supabase
    .from("video_analyses")
    .select("id, niche, result_json, is_public, created_at")
    .eq("id", id)
    .eq("is_public", true)
    .single();

  if (error || !report) {
    return (
      <main style={{ maxWidth: 720, margin: "48px auto", padding: 20 }}>
        <h2>Report Not Found</h2>
        <p style={{ color: "#555" }}>This report does not exist or is private.</p>
        <Link href="/dashboard" style={{ color: "#0055cc" }}>
          Go to Studio →
        </Link>
      </main>
    );
  }

  const analysis = report.result_json || {};

  return (
    <main style={{ maxWidth: 780, margin: "36px auto", padding: 20 }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 16,
        }}
      >
        <span style={{ fontSize: 13, color: "#666" }}>
          Niche: {report.niche || "General"}
        </span>
        <Link
          href="/dashboard"
          style={{ color: "#0055cc", textDecoration: "none", fontWeight: 600 }}
        >
          Analyze Your Own Script →
        </Link>
      </div>

      <section
        style={{
          background: "#fff",
          padding: 24,
          borderRadius: 8,
          border: "1px solid #e5e5e5",
        }}
      >
        <h1 style={{ marginTop: 0 }}>YouTube Hook & Retention Report</h1>
        <h3>Hook Score: {analysis.hook_score ?? "N/A"}/100</h3>

        <h4>Drop-Off Risks</h4>
        <ul>
          {(analysis.drop_off_risks || []).map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>

        <h4>Rewritten Hooks</h4>
        <ul>
          {(analysis.rewritten_hooks || []).map((h, i) => (
            <li key={i}>
              <strong>{h.style}:</strong> {h.hook}
            </li>
          ))}
        </ul>

        <h4>Title Ideas</h4>
        <ul>
          {(analysis.title_ideas || []).map((t, i) => (
            <li key={i}>{t}</li>
          ))}
        </ul>

        <h4>Shorts Clips Ideas</h4>
        <ul>
          {(analysis.shorts_clips || []).map((c, i) => (
            <li key={i}>
              <strong>{c.clip_title}:</strong> {c.lines} <em>({c.caption})</em>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}