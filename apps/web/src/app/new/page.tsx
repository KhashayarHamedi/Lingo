"use client";

import { useState } from "react";
import { repurposeContentAction } from "@/app/actions/repurpose";
import type { GeneratedPost, SourceType } from "@morph/core";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { Loader2, Copy } from "lucide-react";

export default function NewPage() {
  const [url, setUrl] = useState("");
  const [type, setType] = useState<SourceType>("youtube");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GeneratedPost | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!url.trim()) {
      toast.error("Enter a URL");
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const res = await repurposeContentAction(url.trim(), type);
      if (res.success) {
        setResult(res.data);
        toast.success("Content generated!");
      } else {
        toast.error(res.error);
      }
    } catch {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function copyToClipboard(text: string, label: string) {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`${label} copied`);
    } catch {
      toast.error("Failed to copy");
    }
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Repurpose content</h1>
        <p className="text-muted-foreground mt-1">
          Paste a YouTube or Medium URL. We’ll generate LinkedIn posts, tweets, and a Reels script.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl">
        <div className="flex flex-col sm:flex-row gap-2">
          <Input
            type="url"
            placeholder="https://www.youtube.com/watch?v=... or https://medium.com/..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            disabled={loading}
            className="flex-1"
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value as SourceType)}
            disabled={loading}
            className="h-10 rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="youtube">YouTube</option>
            <option value="medium">Medium</option>
          </select>
        </div>
        <Button type="submit" disabled={loading}>
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating…
            </>
          ) : (
            "Generate"
          )}
        </Button>
      </form>

      {result && (
        <div className="space-y-6">
          {result.sourceTitle && (
            <p className="text-muted-foreground text-sm">Source: {result.sourceTitle}</p>
          )}

          <Card>
            <CardHeader>
              <CardTitle>LinkedIn posts (5)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {result.linkedIn.map((post) => (
                <div key={post.id} className="rounded-md border p-4 space-y-2">
                  <p className="text-sm whitespace-pre-wrap">{post.content}</p>
                  {post.hashtags.length > 0 && (
                    <p className="text-muted-foreground text-xs">{post.hashtags.join(" ")}</p>
                  )}
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      copyToClipboard(
                        post.content + "\n\n" + post.hashtags.join(" "),
                        "LinkedIn post"
                      )
                    }
                  >
                    <Copy className="mr-2 h-4 w-4" />
                    Copy
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Tweets / X (10)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {result.tweets.map((tweet) => (
                <div key={tweet.id} className="rounded-md border p-4 space-y-2">
                  <p className="text-sm">{tweet.content}</p>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => copyToClipboard(tweet.content, "Tweet")}
                  >
                    <Copy className="mr-2 h-4 w-4" />
                    Copy
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Instagram Reels script</CardTitle>
              <p className="text-muted-foreground text-sm font-normal">
                ~{result.reelsScript.durationSeconds}s
              </p>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Hook</p>
                <p className="text-sm">{result.reelsScript.hook}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Main points</p>
                <ul className="list-disc list-inside text-sm space-y-1">
                  {result.reelsScript.mainPoints.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">CTA</p>
                <p className="text-sm">{result.reelsScript.cta}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground mb-1">Full script</p>
                <p className="text-sm whitespace-pre-wrap">{result.reelsScript.fullScript}</p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  copyToClipboard(
                    [
                      "HOOK: " + result.reelsScript.hook,
                      "",
                      "MAIN POINTS:",
                      ...result.reelsScript.mainPoints.map((p) => `• ${p}`),
                      "",
                      "CTA: " + result.reelsScript.cta,
                      "",
                      result.reelsScript.fullScript,
                    ].join("\n"),
                    "Reels script"
                  )
                }
              >
                <Copy className="mr-2 h-4 w-4" />
                Copy full script
              </Button>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
