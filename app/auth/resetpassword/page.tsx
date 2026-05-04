"use client";
import { useState } from "react";
import Link from "next/link";
import { useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ath/button";
import { Input } from "@/components/ath/input";
import { Label } from "@/components/ath/label";
import { requestPasswordReset } from "@/app/lib/authAPI";

const ResetPassword = () => {
  const [email, setEmail] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const [error, setError] = useState("");

  const resetMutation = useMutation({
    mutationFn: requestPasswordReset,
    onSuccess: (data) => {
      const message =
        data?.message ||
        "Reset link sent. Please check your email inbox.";
      setSuccessMessage(message);
      setError("");
    },
    onError: (err: any) => {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Could not send reset link. Please try again.";
      setError(message);
      setSuccessMessage("");
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMessage("");
    setError("");
    resetMutation.mutate({ email });
  };

  return (
    <main className="min-h-screen bg-blue-50 flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold text-foreground tracking-tight">Reset Password</h1>
          <p className="mt-6 text-sm text-muted-foreground">
            Enter your email to get reset link
          </p>
        </header>

        <section className="bg-card border border-input bg-white rounded-xl shadow-card p-14">
          <form onSubmit={handleSubmit} className="space-y-5">
            {successMessage && (
              <p className="text-sm text-green-600 text-center">{successMessage}</p>
            )}
            {error && (
              <p className="text-sm text-red-500 text-center">{error}</p>
            )}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-semibold text-foreground">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                // placeholder="i.e. john@mail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 bg-white"
                required
              />
            </div>

            <Button
              type="submit"
              variant="login"
              size="lg"
              disabled={resetMutation.isPending}
              className="w-full bg-blue-500 hover:bg-blue-200 disabled:opacity-60"
            >
              {resetMutation.isPending ? "Sending..." : "Send Reset Link"}
            </Button>
          </form>
        </section>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Remembered the password?{" "}
          <Link href="/" className="text-accent-link hover:underline font-medium text-blue-900">
            Sign in now
          </Link>
        </p>
      </div>
    </main>
  );
};

export default ResetPassword;
