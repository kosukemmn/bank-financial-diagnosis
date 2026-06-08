"use client";

import type { FormEvent } from "react";
import { useState } from "react";
import { isSupabaseAuthConfigured, signInWithPassword, type AuthSession } from "@/lib/supabaseAuth";

export function LoginForm({ onLogin }: { onLogin: (session: AuthSession) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const configured = isSupabaseAuthConfigured();

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const session = await signInWithPassword(email, password);
      onLogin(session);
    } catch (authError) {
      setError(authError instanceof Error ? authError.message : "ログインに失敗しました。");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-paper px-5 py-10 text-ink">
      <section className="w-full max-w-md rounded-md border border-slate-200 bg-white p-7 shadow-soft">
        <p className="text-sm font-semibold text-bank">銀行面談用 財務診断システム</p>
        <h1 className="mt-2 text-3xl font-bold text-navy">ログイン</h1>
        <p className="mt-3 leading-7 text-muted">登録済みのメールアドレスとパスワードでログインしてください。</p>

        {!configured && (
          <div className="mt-5 rounded-md border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
            Supabase環境変数が未設定です。`.env.local` またはVercel環境変数に
            `NEXT_PUBLIC_SUPABASE_URL` と `NEXT_PUBLIC_SUPABASE_ANON_KEY` を設定してください。
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 grid gap-4">
          <label className="grid gap-2">
            <span className="text-sm font-semibold text-slate-700">メールアドレス</span>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
              required
              className="rounded-md border border-slate-300 bg-white px-4 py-3 text-lg outline-none focus:border-bank focus:ring-2 focus:ring-bank/20"
            />
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-semibold text-slate-700">パスワード</span>
            <input
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              autoComplete="current-password"
              required
              className="rounded-md border border-slate-300 bg-white px-4 py-3 text-lg outline-none focus:border-bank focus:ring-2 focus:ring-bank/20"
            />
          </label>

          {error && <p className="rounded-md bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">{error}</p>}

          <button
            type="submit"
            disabled={!configured || loading}
            className="rounded-md bg-bank px-5 py-3 text-lg font-bold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {loading ? "ログイン中..." : "ログイン"}
          </button>
        </form>
      </section>
    </main>
  );
}
