"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    try {
      const response = await fetch("/api/admin/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password }),
      });

      const data = await response.json();

      if (!response.ok) {
        // Use the error message from the API response (e.g., "Too many login attempts. Try again later.") 
        // or fall back to "Invalid password"
        setError(data.error || "Invalid password");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
    }
  }

  return (
    <main className="min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] flex flex-col items-center justify-center p-6 sm:p-12 relative overflow-hidden transition-colors duration-300">
      
      {/* Background Ambience & Grids */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] blur-[120px] pointer-events-none opacity-40"
        style={{ background: 'var(--glow-color)' }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_50%,var(--glow-color),rgba(255,255,255,0))] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border-color)_1px,transparent_1px),linear-gradient(to_bottom,var(--border-color)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      {/* Main Container / Card */}
      <div className="w-full max-w-sm flex flex-col gap-6 z-10 p-8 rounded-3xl bg-[var(--bg-card)] border border-[var(--border-color)] backdrop-blur-md shadow-2xl transition-all">
        
        {/* Simple Logo / Branding Dot */}
        <div className="flex flex-col items-center gap-3">
          <div className="w-4 h-4 rounded-full bg-[var(--accent-color)] shadow-[0_0_12px_var(--accent-color)]" />
          <h1 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">Admin Login</h1>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-1.5">
            <input
              type="password"
              placeholder="Admin password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full py-3.5 px-4 rounded-2xl bg-[var(--bg-primary)] text-[var(--text-primary)] placeholder-[var(--text-muted)] text-sm font-medium border border-[var(--border-color)] focus:border-[var(--accent-color)] focus:outline-none transition-all"
            />
          </div>

          <button
            type="submit"
            style={{
              backgroundColor: 'var(--accent-color)',
              color: 'var(--accent-text)',
            }}
            className="w-full py-3.5 px-6 rounded-2xl font-bold text-sm shadow-xl transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 focus:outline-none cursor-pointer"
          >
            Login
          </button>
        </form>

        {error && (
          <p className="text-xs text-red-500 font-medium text-center bg-red-500/10 py-2.5 px-3 rounded-xl border border-red-500/20">
            {error}
          </p>
        )}
      </div>
    </main>
  );
}