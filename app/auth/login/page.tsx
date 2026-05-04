"use client";
import { useState, Suspense } from "react";
import { Button } from "@/components/ath/button";
import { Input } from "@/components/ath/input";
import { Label } from "@/components/ath/label";
import { Checkbox } from "@/components/ath/checkbox";
import { login } from "@/app/lib/authAPI";
import { useMutation } from "@tanstack/react-query";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { notifyAuthStateChanged } from "@/app/lib/authStorage";

const LoginContent = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState<string>("");

  const loginMutation = useMutation({
    mutationFn: login,
    onSuccess: () => {
      notifyAuthStateChanged();
      const nextRoute = searchParams.get("next");
      router.replace(nextRoute || "/");
    },
    onError: (err: any) => {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Login failed. Please try again.";
      setError(message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      console.error("Email and password required");
      return;
    }
    loginMutation.mutate({ email, password });
  };

  return (
    <main className="min-h-screen bg-blue-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <header className="text-center mb-10 font-sans">
          <h1 className="text-4xl font-bold text-foreground tracking-tight">Login</h1>
          <p className="mt-3 text-sm text-muted-foreground">
            To get started, you need to sign in here.
          </p>
        </header>

        <section className="bg-card border border-input bg-white rounded-xl shadow-card p-14">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-semibold text-foreground">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 bg-white"
                required
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label htmlFor="password" className="text-sm font-semibold text-foreground">
                  Password
                </Label>
                <Link
                  href="/auth/resetpassword"
                  className="text-sm text-blue-900 hover:underline font-medium"
                >
                  Forgot password?
                </Link>
              </div>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 bg-white"
                required
              />
            </div>

            <div className="flex items-center gap-2 pt-1">
              <Checkbox
                id="remember"
                checked={remember}
                onCheckedChange={(v) => setRemember(v === true)}
              />
              <Label htmlFor="remember" className="text-sm text-muted-foreground font-normal cursor-pointer">
                Remember me
              </Label>
            </div>

            {error && <p className="text-sm text-red-500">{error}</p>}

            <Button type="submit" variant="login" size="lg" className="w-full cursor-pointer bg-blue-500 hover:bg-blue-200 focus:ring-4 focus:ring-purple-300">
              Sign In
            </Button>
          </form>
        </section>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Don't have an account?{" "}
          <Link href="/auth/signup" className="text-accent-link hover:underline font-medium text-blue-900">
            Create an account
          </Link>
        </p>
      </div>
    </main>
  );
};

export default function Index() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
      <LoginContent />
    </Suspense>
  );
}