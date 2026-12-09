"use client";

import AuthForm from "../components/AuthForm";
import Dashboard from "../components/Dashboard";
import { useAuth } from "../lib/useAuth";

export default function Home() {
  const { user, loading, signIn, signUp, signOut } = useAuth();

  if (loading) {
    return (
      <main className="mx-auto max-w-2xl p-8">
        <p className="text-gray-500">読み込み中...</p>
      </main>
    );
  }

  if (!user) {
    return <AuthForm onSignIn={signIn} onSignUp={signUp} />;
  }

  return <Dashboard email={user.email ?? ""} onSignOut={signOut} />;
}
