"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, FileQuestion, Home } from "lucide-react";
import { useAuth } from "@/lib/auth";

export default function NotFoundPage() {
  const router = useRouter();
  const { user } = useAuth();

  function handleBack() {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push(user ? "/dashboard" : "/");
    }
  }

  function handleHome() {
    router.push(user ? "/dashboard" : "/");
  }

  return (
    <div
      className="flex min-h-screen w-full items-center justify-center px-4 py-10"
      style={{ background: "linear-gradient(135deg,#dbeafe 0%,#e0ecff 35%,#eff6ff 65%,#f4f8ff 100%)" }}
    >
      <div
        className="w-full max-w-md rounded-3xl border border-white/80 bg-white/90 p-8 text-center shadow-2xl backdrop-blur-xl"
        style={{ boxShadow: "0 24px 64px rgba(37,99,235,0.14)" }}
      >
        <div
          className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl text-white shadow-lg"
          style={{
            background: "linear-gradient(135deg,var(--brand),var(--brand-dark))",
            boxShadow: "0 8px 24px var(--brand-glow)",
          }}
        >
          <FileQuestion className="size-7" />
        </div>

        <p className="text-xs font-bold uppercase tracking-widest" style={{ color: "var(--brand)" }}>
          404 · Page Not Available
        </p>
        <h1 className="mt-2 text-2xl font-black tracking-tight text-foreground">
          This page isn&apos;t ready yet
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The section you opened hasn&apos;t been built yet or the page could not be found.
        </p>

        <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
          <button
            type="button"
            onClick={handleBack}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-bold text-white transition hover:opacity-90 active:scale-[0.98]"
            style={{
              background: "linear-gradient(135deg,var(--brand),var(--brand-dark))",
              boxShadow: "0 4px 16px var(--brand-glow)",
            }}
          >
            <ArrowLeft className="size-4" />
            Go Back
          </button>
          <button
            type="button"
            onClick={handleHome}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-border bg-surface-muted px-4 py-2.5 text-sm font-semibold text-foreground transition hover:bg-blue-50"
          >
            <Home className="size-4" />
            Home
          </button>
        </div>
      </div>
    </div>
  );
}
