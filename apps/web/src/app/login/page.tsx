"use client";

import { useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { createClient, isSupabaseConfigured, SUPABASE_CONFIG_LINK } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [emailSentTo, setEmailSentTo] = useState<string | null>(null);
  const searchParams = useSearchParams();
  const supabaseConfigured = isSupabaseConfigured();

  useEffect(() => {
    const error = searchParams.get("error");
    if (error === "auth" || error === "no_code") {
      toast.error("Sign-in link expired or invalid. Request a new link below.");
    } else if (error === "config") {
      toast.error("Supabase is not configured. Check your .env.local.");
    }
  }, [searchParams]);

  async function handleMagicLink(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim()) {
      toast.error("Enter your email");
      return;
    }
    setLoading(true);
    setEmailSentTo(null);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOtp({
        email: email.trim(),
        options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
      });
      if (error) throw error;
      setEmailSentTo(email.trim());
      setEmail("");
      toast.success("Link sent! Check your email.");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogle() {
    setLoading(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: { redirectTo: `${window.location.origin}/auth/callback` },
      });
      if (error) throw error;
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Login failed");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background p-4">
      {!supabaseConfigured && (
        <div className="w-full max-w-md mb-4 rounded-lg border border-amber-500/50 bg-amber-500/10 px-4 py-3 text-sm text-amber-800 dark:text-amber-200">
          <p className="font-medium">Sign-in needs Supabase</p>
          <p className="mt-1 text-muted-foreground">
            Add <code className="rounded bg-muted px-1">NEXT_PUBLIC_SUPABASE_URL</code> and{" "}
            <code className="rounded bg-muted px-1">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to{" "}
            <code className="rounded bg-muted px-1">.env.local</code>.
          </p>
          <a
            href={SUPABASE_CONFIG_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-block text-primary underline underline-offset-2"
          >
            Get URL &amp; key from Supabase dashboard →
          </a>
        </div>
      )}
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-2xl font-bold">Morph</CardTitle>
          <p className="text-muted-foreground text-sm">
            AI-powered content repurposer. Sign in to continue.
          </p>
        </CardHeader>
        <CardContent className="space-y-4">
          {emailSentTo ? (
            <div className="rounded-lg border border-green-500/30 bg-green-500/10 p-4 text-center">
              <p className="font-medium text-green-800 dark:text-green-200">
                Check your email
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                We sent a sign-in link to <strong>{emailSentTo}</strong>. Click the link in that email to sign in.
              </p>
              <p className="mt-2 text-xs text-muted-foreground">
                The link opens in this browser. Didn’t get it? Check spam or use a different email below.
              </p>
              <Button
                type="button"
                variant="ghost"
                className="mt-3"
                onClick={() => setEmailSentTo(null)}
              >
                Use a different email
              </Button>
            </div>
          ) : (
            <>
              <form onSubmit={handleMagicLink} className="space-y-2">
                <Input
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={loading}
                />
                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? "Sending…" : "Send magic link"}
                </Button>
              </form>
              <div className="relative">
                <span className="bg-card px-2 text-xs text-muted-foreground absolute left-1/2 -translate-x-1/2 -translate-y-1/2">
                  or
                </span>
                <div className="border-t pt-4" />
              </div>
              <Button
                type="button"
                variant="outline"
                className="w-full"
                onClick={handleGoogle}
                disabled={loading}
              >
                Continue with Google
              </Button>
            </>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
