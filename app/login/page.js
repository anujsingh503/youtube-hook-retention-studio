"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { getBrowserSupabase } from "@/lib/supabase";

export default function LoginPage() {
  const router = useRouter();
  const supabase = getBrowserSupabase();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function handleAuth(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      if (isSignUp) {
        const { error: signUpError } = await supabase.auth.signUp({
          email,
          password,
        });
        if (signUpError) throw signUpError;
        setMessage("Account created! Please check your email or log in directly.");
      } else {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (signInError) throw signInError;
        router.push("/dashboard");
        router.refresh();
      }
    } catch (err) {
      setError(err.message || "Authentication failed.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      style={{
        maxWidth: 420,
        margin: "60px auto",
        padding: 24,
        background: "#fff",
        borderRadius: 8,
        border: "1px solid #e5e5e5",
      }}
    >
      <p style={{ marginTop: 0 }}>
        <Link href="/" style={{ color: "#0055cc", textDecoration: "none", fontSize: 14 }}>
          ← Back to Home
        </Link>
      </p>
      <h1>{isSignUp ? "Creator Sign Up" : "Creator Login"}</h1>
      <p style={{ color: "#555" }}>
        Sign in to your YouTube script and retention analyzer dashboard.
      </p>

      <form onSubmit={handleAuth} style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <input
          type="email"
          required
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc" }}
        />
        <input
          type="password"
          required
          minLength={6}
          placeholder="Password (min 6 chars)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc" }}
        />
        <button
          type="submit"
          disabled={loading}
          style={{
            padding: 12,
            cursor: "pointer",
            background: "#e8f1ff",
            color: "#0044aa",
            border: "1px solid #b8d4ff",
            borderRadius: 6,
            fontWeight: 600,
          }}
        >
          {loading ? "Please wait..." : isSignUp ? "Create Free Account" : "Login"}
        </button>
      </form>

      {error && <p style={{ color: "crimson", marginTop: 12 }}>{error}</p>}
      {message && <p style={{ color: "green", marginTop: 12 }}>{message}</p>}

      <button
        type="button"
        onClick={() => {
          setIsSignUp(!isSignUp);
          setError("");
          setMessage("");
        }}
        style={{
          marginTop: 16,
          background: "none",
          border: "none",
          color: "#0055cc",
          cursor: "pointer",
          padding: 0,
        }}
      >
        {isSignUp ? "Already have an account? Log in" : "New user? Create a free account"}
      </button>
    </main>
  );
}