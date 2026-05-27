"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

export function LoginForm() {
  const router = useRouter();
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    const fd = new FormData(e.currentTarget);
    const email = fd.get("email") as string;
    const password = fd.get("password") as string;

    await new Promise((r) => setTimeout(r, 900));

    // Mock auth: store session in localStorage
    if (password.length < 6) {
      setError("Invalid email or password. Please try again.");
      setLoading(false);
      return;
    }

    localStorage.setItem(
      "butai-session",
      JSON.stringify({ email, name: email.split("@")[0], loggedIn: true })
    );
    router.push("/account/orders");
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-10">
          <Link
            href="/"
            className="font-display text-3xl tracking-[0.3em] text-foreground hover:text-primary transition-colors"
          >
            BUTAI
          </Link>
          <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-muted-foreground mt-2">
            Member Login
          </p>
        </div>

        <div className="border border-border bg-surface p-8">
          <h1 className="font-display text-3xl tracking-wide mb-6">
            WELCOME BACK
          </h1>

          {error && (
            <div className="bg-destructive/10 border border-destructive/30 text-destructive text-xs px-4 py-3 mb-5 leading-relaxed">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-[10px] font-bold tracking-[0.2em] uppercase mb-2"
              >
                Email Address
              </label>
              <div className="relative">
                <Mail
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  className="w-full bg-background border border-border pl-9 pr-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/40"
                  placeholder="you@example.com"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="password"
                  className="text-[10px] font-bold tracking-[0.2em] uppercase"
                >
                  Password
                </label>
                <a
                  href="#"
                  className="text-[10px] text-muted-foreground hover:text-primary transition-colors"
                >
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <Lock
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <input
                  id="password"
                  name="password"
                  type={showPw ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  className="w-full bg-background border border-border pl-9 pr-10 py-3 text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/40"
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                  aria-label={showPw ? "Hide password" : "Show password"}
                >
                  {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
            </div>

            {/* Remember me */}
            <label className="flex items-center gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                name="remember"
                className="w-3.5 h-3.5 border border-border bg-background accent-primary"
              />
              <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors">
                Remember me for 30 days
              </span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className={cn(
                "w-full py-4 text-xs font-black tracking-[0.2em] uppercase",
                "bg-primary text-primary-foreground",
                "hover:bg-primary/90 transition-colors glow-red-sm",
                "disabled:opacity-60 disabled:cursor-not-allowed"
              )}
            >
              {loading ? "SIGNING IN..." : "SIGN IN"}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-border text-center">
            <p className="text-xs text-muted-foreground">
              New to Butai?{" "}
              <Link
                href="/account/register"
                className="text-primary hover:underline underline-offset-2 font-semibold"
              >
                Create an account
              </Link>
            </p>
          </div>
        </div>

        {/* Demo hint */}
        <p className="text-center text-[10px] text-muted-foreground/60 mt-5 leading-relaxed">
          Demo mode — enter any email and a password of 6+ characters to sign in.
        </p>
      </div>
    </div>
  );
}
