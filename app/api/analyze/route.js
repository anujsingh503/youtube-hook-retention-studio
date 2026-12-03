import { NextResponse } from "next/server";
import { getServerSupabase } from "@/lib/supabase";
import { safeParseGeminiJson } from "@/lib/parseJson";

const MAX_SCRIPT_CHARS = 15000;
const FREE_LIFETIME_LIMIT = 2;
const GEMINI_MODELS = [
  "gemini-3.8-flash",
  "gemini-3.7-flash",
  "gemini-3.6-flash",
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
];

async function callGeminiWithRetry(apiKey, prompt) {
  let lastResponse = null;
  let lastErrorText = "";
  let lastAbortError = null;

  for (const model of GEMINI_MODELS) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            temperature: 0.5,
            responseMimeType: "application/json",
          },
        }),
      });

      clearTimeout(timeoutId);

      if (
        response.ok ||
        response.status === 400 ||
        response.status === 401 ||
        response.status === 403 ||
        response.status === 429
      ) {
        return { response, errorText: "" };
      }

      const errText = await response.text().catch(() => "");
      console.error(`Gemini API error (${model}):`, response.status, errText);
      lastResponse = response;
      lastErrorText = errText;

      if (response.status === 503 || response.status === 404) {
        continue;
      }

      return { response, errorText: errText };
    } catch (err) {
      clearTimeout(timeoutId);
      if (err?.name === "AbortError") {
        console.error(`Gemini timeout (${model})`);
        lastAbortError = err;
        continue;
      }
      throw err;
    }
  }

  return { response: lastResponse, errorText: lastErrorText, abortError: lastAbortError };
}

export async function POST(req) {
  try {
    const authHeader = req.headers.get("authorization");
    const token = authHeader?.startsWith("Bearer ") ? authHeader.slice(7) : null;

    if (!token) {
      return NextResponse.json({ error: "Please log in first." }, { status: 401 });
    }

    const supabase = getServerSupabase();
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser(token);

    if (authError || !user) {
      return NextResponse.json({ error: "Session is invalid. Please log in again." }, { status: 401 });
    }

    const body = await req.json().catch(() => null);
    const scriptText = typeof body?.script === "string" ? body.script.trim() : "";
    const niche = typeof body?.niche === "string" ? body.niche.trim().slice(0, 80) : "General";

    if (!scriptText) {
      return NextResponse.json({ error: "Please enter a video script or transcript." }, { status: 400 });
    }

    if (scriptText.length > MAX_SCRIPT_CHARS) {
      return NextResponse.json(
        {
          error: `Script is too long (${scriptText.length} chars). Please keep it within ${MAX_SCRIPT_CHARS} characters.`,
        },
        { status: 413 }
      );
    }

    const today = new Date().toISOString().slice(0, 10);
    let { data: profile } = await supabase
      .from("profiles")
      .select("id, plan, credits_used_today, last_reset_date")
      .eq("id", user.id)
      .single();

    if (!profile) {
      const { data: created, error: insertErr } = await supabase
        .from("profiles")
        .insert({
          id: user.id,
          email: user.email,
          plan: "free",
          credits_used_today: 0,
          last_reset_date: today,
        })
        .select()
        .single();

      if (insertErr) {
        return NextResponse.json({ error: "Unable to set up user profile." }, { status: 500 });
      }
      profile = created;
    }

    const isPro = profile.plan === "pro";
    const totalUsed = profile.credits_used_today || 0;

    if (!isPro && totalUsed >= FREE_LIFETIME_LIMIT) {
      return NextResponse.json(
        {
          error: `You have used all ${FREE_LIFETIME_LIMIT} free analyses on your account. Upgrade to Pro for unlimited analyses.`,
          upgradeRequired: true,
        },
        { status: 403 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: "Gemini API key is not configured on the server." }, { status: 500 });
    }

    const prompt = `
You are a YouTube Retention & Growth Strategist.
Analyze the script below (Niche: ${niche}).

Language Rule:
- Detect the primary language of the provided script.
- If the script is primarily in Hindi (Devanagari or Hinglish), write all text values ("drop_off_risks", "hook", "title_ideas", "clip_title", "lines", "caption") in Hindi (Devanagari).
- If the script is primarily in English, write all text values in clear, natural English.
- Keep JSON keys and the "style" labels ("Curiosity Gap", "Bold Claim", "Relatable Mistake") in English.

Return ONLY valid JSON matching this exact structure:
{
  "hook_score": 0,
  "drop_off_risks": ["reason 1", "reason 2"],
  "rewritten_hooks": [
    {"style": "Curiosity Gap", "hook": "..."},
    {"style": "Bold Claim", "hook": "..."},
    {"style": "Relatable Mistake", "hook": "..."}
  ],
  "title_ideas": ["title 1", "title 2", "title 3", "title 4", "title 5"],
  "shorts_clips": [
    {"clip_title": "...", "lines": "...", "caption": "..."}
  ]
}

Script:
${scriptText}
`;

    const { response: geminiResponse, errorText, abortError } = await callGeminiWithRetry(apiKey, prompt);

    if (!geminiResponse) {
      if (abortError) {
        return NextResponse.json(
          { error: "The request timed out. Please try again in a moment." },
          { status: 504 }
        );
      }
      return NextResponse.json({ error: "AI service is not responding right now." }, { status: 502 });
    }

    if (geminiResponse.status === 429) {
      return NextResponse.json(
        { error: "AI quota or rate limit reached. Please try again in 1 minute." },
        { status: 429 }
      );
    }

    if (!geminiResponse.ok) {
      const normalizedErr = errorText.toLowerCase();
      const isHighDemand = geminiResponse.status === 503 || normalizedErr.includes("high demand");
      return NextResponse.json(
        {
          error: isHighDemand
            ? "Gemini models are currently experiencing high demand (503). Please try again shortly."
            : "AI service is not responding right now.",
        },
        { status: 502 }
      );
    }

    const geminiData = await geminiResponse.json();
    const rawText = geminiData?.candidates?.[0]?.content?.parts?.[0]?.text;

    let parsedResult;
    try {
      parsedResult = safeParseGeminiJson(rawText);
    } catch {
      return NextResponse.json(
        { error: "Unable to parse the AI output format. Please try again." },
        { status: 502 }
      );
    }

    let remainingCredits = "unlimited";

    if (!isPro) {
      const nextUsedCount = totalUsed + 1;

      await supabase
        .from("profiles")
        .update({
          credits_used_today: nextUsedCount,
          last_reset_date: today,
        })
        .eq("id", user.id);

      remainingCredits = Math.max(0, FREE_LIFETIME_LIMIT - nextUsedCount);
    }

    const { data: savedReport } = await supabase
      .from("video_analyses")
      .insert({
        user_id: user.id,
        niche,
        input_text: scriptText,
        result_json: parsedResult,
      })
      .select("id")
      .single();

    return NextResponse.json({
      analysis: parsedResult,
      reportId: savedReport?.id || null,
      isPro,
      remainingFreeCredits: remainingCredits,
      remainingFreeToday: remainingCredits,
    });
  } catch (err) {
    console.error("Analyze route error:", err?.name, err?.message || err);
    if (err?.name === "AbortError") {
      return NextResponse.json(
        { error: "The request took too long. Please try again with a shorter script." },
        { status: 504 }
      );
    }
    return NextResponse.json({ error: "Unexpected server error occurred." }, { status: 500 });
  }
}