"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

const field =
  "lf-focus mt-2 w-full border-0 border-b border-[#c9a66b]/40 bg-transparent py-3 text-[17px] font-light text-[#f6efe3] placeholder:text-[#f6efe3]/30 focus:border-[#ecd9a8]";

export default function LoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    const f = new FormData(e.currentTarget);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: f.get("email"), password: f.get("password") }),
      });
      const j = await res.json().catch(() => ({}));
      if (!res.ok) {
        setError(j.error || "Something went wrong. Please try again.");
        return;
      }
      const next = params.get("next");
      // Only ever send people to a staff page on this site.
      router.replace(next && next.startsWith("/pos") ? next : "/pos");
      router.refresh();
    } catch {
      setError("We couldn’t reach the server. Check your connection and try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="lf-rise w-full max-w-md text-center">
      <p className="text-[11px] uppercase tracking-[0.3em] text-[#c9a66b]">Staff only</p>
      <h1 className="f-display mt-4 text-6xl font-light leading-none sm:text-7xl">
        Sign <span className="gold-text italic">in</span>
      </h1>
      <form onSubmit={submit} className="mt-12 space-y-8 text-left" noValidate>
        <label className="block text-sm text-[#f6efe3]/60">
          Email
          <input name="email" type="email" required autoComplete="username" className={field} />
        </label>
        <label className="block text-sm text-[#f6efe3]/60">
          Password
          <input name="password" type="password" required autoComplete="current-password" className={field} />
        </label>
        <p role="alert" aria-live="polite" className="min-h-[1.5rem] text-sm text-[#e7b4a6]">
          {error}
        </p>
        <button type="submit" disabled={busy} className="btn btn-gold lf-focus w-full disabled:opacity-60">
          {busy ? "Signing in…" : "Sign in"}
        </button>
      </form>
    </div>
  );
}
