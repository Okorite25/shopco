"use client";
import { useState } from "react";
import Link from "next/link";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ath/button";
import { Input } from "@/components/ath/input";
import { Label } from "@/components/ath/label";
import { Checkbox } from "@/components/ath/checkbox";
import { signup } from "@/app/lib/authAPI";
import { notifyAuthStateChanged } from "@/app/lib/authStorage";

const Signup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [avatar, setAvatar] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agreed, setAgreed] = useState(false);
  const [error, setError] = useState("");

  const signupMutation = useMutation({
    mutationFn: signup,
    onSuccess: () => {
      notifyAuthStateChanged();
      window.location.href = "/";
    },
    onError: (err: any) => {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Signup failed. Please try again.";
      setError(message);
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name || !email || !password) {
      setError("All fields are required");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (!agreed) {
      setError("You must agree to the terms and conditions");
      return;
    }

    signupMutation.mutate({ name, email, password, avatar });
  };

  return (
    <main className="min-h-screen bg-blue-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold text-foreground tracking-tight">Sign up</h1>
          <p className="mt-8 text-sm text-muted-foreground">
            To get started, you need to sign up here.
          </p>
        </header>

        <section className="bg-card border border-input bg-white rounded-xl shadow-card p-14">
          <form onSubmit={handleSubmit} className="space-y-5">

            {error && (
              <p className="text-sm text-red-500 text-center">{error}</p>
            )}

            <div className="space-y-2">
              <Label htmlFor="name" className="text-sm font-semibold text-foreground">
                First &amp; Last Name
              </Label>
              <Input
                id="name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-11 bg-white"
                required
              />
            </div>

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
              <Label htmlFor="password" className="text-sm font-semibold text-foreground">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-11 bg-white"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword" className="text-sm font-semibold text-foreground">
                Confirm Password
              </Label>
              <Input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="h-11 bg-white"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="profilePicture" className="text-sm font-semibold text-foreground">
                Enter Profile Picture URL
              </Label>
              <Input
                id="profilePicture"
                type="text"
                value={avatar}
                onChange={(e) => setAvatar(e.target.value)}
                className="h-11 bg-white"
              />
            </div>

            <div className="flex items-center gap-2 pt-1">
              <Checkbox
                id="terms"
                checked={agreed}
                onCheckedChange={(v) => setAgreed(v === true)}
              />
              <Label htmlFor="terms" className="text-sm text-muted-foreground font-normal cursor-pointer">
                I agree to the Terms &amp; conditions
              </Label>
            </div>

            <Button
              type="submit"
              variant="login"
              size="lg"
              disabled={signupMutation.isPending}
              className="w-full cursor-pointer bg-blue-500 hover:bg-blue-200 focus:ring-4 focus:ring-purple-300"
            >
              {signupMutation.isPending ? "Creating account..." : "Create an account"}
            </Button>

          </form>
        </section>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Already have an account?{" "}
          <Link href="/auth/login" className="text-accent-link hover:underline font-medium text-blue-900">
            Sign in now
          </Link>
        </p>
      </div>
    </main>
  );
};

export default Signup;