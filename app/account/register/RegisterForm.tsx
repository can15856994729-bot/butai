"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Lock, Mail, User } from "lucide-react";
import { cn } from "@/lib/utils";

export function RegisterForm() {
  const router = useRouter();
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (fd: FormData) => {
    const errs: Record<string, string> = {};
    const email = fd.get("email") as string;
    const password = fd.get("password") as string;
    const confirm = fd.get("confirm") as string;
    const firstName = fd.get("firstName") as string;

    if (!firstName.trim()) errs.firstName = "First name is required.";
    if (!email.includes("@")) errs.email = "Enter a valid email address.";
    if (password.length < 8)
      errs.password = "Password must be at least 8 characters.";
    if (password !== confirm) errs.confirm = "Passwords do not match.";
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const errs = validate(fd);

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));

    const email = fd.get("email") as string;
    const firstName = fd.get("firstName") as string;
    const lastName = fd.get("lastName") as string;

    localStorage.setItem(
      "butai-session",
      JSON.stringify({
        email,
        name: `${firstName} ${lastName}`.trim(),
        loggedIn: true,
        createdAt: new Date().toISOString(),
      })
    );

    router.push("/account/orders");
  };

  const field = (name: string) =>
    errors[name] ? (
      <p className="text-[10px] text-destructive mt-1">{errors[name]}</p>
    ) : null;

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
            Create Account
          </p>
        </div>

        <div className="border border-border bg-surface p-8">
          <h1 className="font-display text-3xl tracking-wide mb-6">
            JOIN BUTAI
          </h1>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            {/* Name row */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label
                  htmlFor="firstName"
                  className="block text-[10px] font-bold tracking-[0.2em] uppercase mb-2"
                >
                  First Name <span className="text-primary">*</span>
                </label>
                <div className="relative">
                  <User
                    size={13}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    id="firstName"
                    name="firstName"
                    type="text"
                    autoComplete="given-name"
                    className={cn(
                      "w-full bg-background border pl-9 pr-3 py-3 text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/40",
                      errors.firstName ? "border-destructive" : "border-border"
                    )}
                    placeholder="Jane"
                  />
                </div>
                {field("firstName")}
              </div>
              <div>
                <label
                  htmlFor="lastName"
                  className="block text-[10px] font-bold tracking-[0.2em] uppercase mb-2"
                >
                  Last Name
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  autoComplete="family-name"
                  className="w-full bg-background border border-border px-3 py-3 text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/40"
                  placeholder="Doe"
                />
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="block text-[10px] font-bold tracking-[0.2em] uppercase mb-2"
              >
                Email Address <span className="text-primary">*</span>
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
                  autoComplete="email"
                  className={cn(
                    "w-full bg-background border pl-9 pr-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/40",
                    errors.email ? "border-destructive" : "border-border"
                  )}
                  placeholder="you@example.com"
                />
              </div>
              {field("email")}
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="block text-[10px] font-bold tracking-[0.2em] uppercase mb-2"
              >
                Password <span className="text-primary">*</span>
              </label>
              <div className="relative">
                <Lock
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <input
                  id="password"
                  name="password"
                  type={showPw ? "text" : "password"}
                  autoComplete="new-password"
                  className={cn(
                    "w-full bg-background border pl-9 pr-10 py-3 text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/40",
                    errors.password ? "border-destructive" : "border-border"
                  )}
                  placeholder="Min. 8 characters"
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
              {field("password")}
            </div>

            {/* Confirm password */}
            <div>
              <label
                htmlFor="confirm"
                className="block text-[10px] font-bold tracking-[0.2em] uppercase mb-2"
              >
                Confirm Password <span className="text-primary">*</span>
              </label>
              <div className="relative">
                <Lock
                  size={14}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                />
                <input
                  id="confirm"
                  name="confirm"
                  type={showPw ? "text" : "password"}
                  autoComplete="new-password"
                  className={cn(
                    "w-full bg-background border pl-9 pr-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors placeholder:text-muted-foreground/40",
                    errors.confirm ? "border-destructive" : "border-border"
                  )}
                  placeholder="Repeat password"
                />
              </div>
              {field("confirm")}
            </div>

            {/* Newsletter opt-in */}
            <label className="flex items-start gap-2.5 cursor-pointer group">
              <input
                type="checkbox"
                name="newsletter"
                defaultChecked
                className="mt-0.5 w-3.5 h-3.5 border border-border bg-background accent-primary flex-shrink-0"
              />
              <span className="text-xs text-muted-foreground leading-relaxed group-hover:text-foreground transition-colors">
                Subscribe to the Butai newsletter for exclusive drops, early
                access, and member-only offers.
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
              {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
            </button>

            <p className="text-[10px] text-muted-foreground leading-relaxed text-center">
              By creating an account you agree to our{" "}
              <Link
                href="/policies/terms"
                className="text-primary hover:underline underline-offset-2"
              >
                Terms of Service
              </Link>{" "}
              and{" "}
              <Link
                href="/policies/privacy"
                className="text-primary hover:underline underline-offset-2"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </form>

          <div className="mt-6 pt-6 border-t border-border text-center">
            <p className="text-xs text-muted-foreground">
              Already have an account?{" "}
              <Link
                href="/account/login"
                className="text-primary hover:underline underline-offset-2 font-semibold"
              >
                Sign in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
