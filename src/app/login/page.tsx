import { Suspense } from "react";
import type { Metadata } from "next";
import LoginForm from "./LoginForm";

export const metadata: Metadata = { title: "Staff sign in | Luxury Fixtures", robots: { index: false } };

export default function LoginPage() {
  return (
    <section className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#0a0a0a] px-6 pb-16 pt-32 text-[#f6efe3]">
      <div aria-hidden className="absolute inset-0 -z-10" style={{ background: "radial-gradient(50% 55% at 50% 0%, rgba(255,214,150,.22), transparent 72%)" }} />
      <Suspense fallback={null}>
        <LoginForm />
      </Suspense>
    </section>
  );
}
