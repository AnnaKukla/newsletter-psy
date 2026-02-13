"use client";

import { FormEvent, useState } from "react";
import { supabase } from "../lib/supabase";

type Status = {
  type: "idle" | "loading" | "success" | "error";
  message?: string;
};

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>({ type: "idle" });

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    if (!isValidEmail(email)) {
      setStatus({
        type: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    setStatus({ type: "loading" });

    const { error } = await supabase
      .from("subscribers")
      .insert({ email: email.toLowerCase().trim() });

    if (error) {
      console.error(error);
      setStatus({
        type: "error",
        message:
          "Something went wrong while signing you up. Please try again.",
      });
      return;
    }

    setStatus({
      type: "success",
      message: "You're in! Check your inbox for future updates.",
    });
    setEmail("");
  };

  const isLoading = status.type === "loading";

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 flex w-full max-w-md flex-col gap-3 rounded-2xl bg-slate-900/60 p-4 shadow-xl ring-1 ring-slate-800/80 backdrop-blur"
    >
      <label className="text-sm font-medium text-slate-200" htmlFor="email">
        Join the newsletter
      </label>
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          className="h-11 flex-1 rounded-xl border border-slate-700 bg-slate-900/70 px-3 text-sm text-slate-50 placeholder:text-slate-500 outline-none transition focus:border-brand-500 focus:ring-2 focus:ring-brand-500/40"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading}
          className="inline-flex h-11 items-center justify-center rounded-xl bg-gradient-to-r from-brand-500 to-sky-500 px-4 text-sm font-semibold text-white shadow-lg shadow-brand-500/30 transition hover:shadow-brand-500/50 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isLoading ? "Signing up..." : "Sign up"}
        </button>
      </div>

      {status.type === "success" && status.message && (
        <p className="text-sm font-medium text-emerald-400">{status.message}</p>
      )}

      {status.type === "error" && status.message && (
        <p className="text-sm font-medium text-rose-400">{status.message}</p>
      )}

      <p className="text-xs text-slate-400">
        No spam, ever. Just occasional updates on new content.
      </p>
    </form>
  );
}

