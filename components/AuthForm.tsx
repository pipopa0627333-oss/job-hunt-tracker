"use client";

import { useState, type FormEvent } from "react";

type Result = Promise<{ error: { message: string } | null }>;

type Props = {
  onSignIn: (email: string, password: string) => Result;
  onSignUp: (email: string, password: string) => Result;
};

export default function AuthForm({ onSignIn, onSignUp }: Props) {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBusy(true);
    setError(null);

    const { error } =
      mode === "login"
        ? await onSignIn(email, password)
        : await onSignUp(email, password);

    setBusy(false);
    if (error) setError(error.message);
  };

  return (
    <main className="mx-auto max-w-sm space-y-6 p-8">
      <h1 className="text-3xl font-bold">就活管理アプリ</h1>
      <h2 className="text-xl font-semibold">
        {mode === "login" ? "ログイン" : "新規登録"}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email" className="block text-sm font-medium">
            メールアドレス
          </label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="mt-1 w-full rounded border border-gray-300 p-2"
          />
        </div>

        <div>
          <label htmlFor="password" className="block text-sm font-medium">
            パスワード（8文字以上）
          </label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={8}
            className="mt-1 w-full rounded border border-gray-300 p-2"
          />
        </div>

        {error && (
          <p className="rounded border border-red-300 bg-red-50 p-3 text-sm text-red-700">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={busy}
          className="w-full rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {busy ? "処理中..." : mode === "login" ? "ログイン" : "登録する"}
        </button>
      </form>

      <button
        type="button"
        onClick={() => {
          setMode(mode === "login" ? "signup" : "login");
          setError(null);
        }}
        className="text-sm text-blue-600 hover:underline"
      >
        {mode === "login"
          ? "アカウントがない方は、新規登録"
          : "アカウントをお持ちの方は、ログイン"}
      </button>
    </main>
  );
}
