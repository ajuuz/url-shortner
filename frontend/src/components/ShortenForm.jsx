"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Card } from "@/components/ui/card";
import { createShortUrl } from "@/api/apiService";
import { Copy, Check, AlertCircle, CheckCircle2 } from "lucide-react";

export default function ShortenForm({ onCreated }) {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!url.trim()) return;

    setLoading(true);
    try {
      const res = await createShortUrl(url);
      setResult(res);
      setUrl("");
      if (onCreated) onCreated();
    } catch (err) {
      setResult({ error: err.message });
    } finally {
      setLoading(false);
    }
  }

  const handleCopy = async () => {
    if (result?.shortUrl) {
      try {
        await navigator.clipboard.writeText(result.shortUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (err) {
        console.error("Failed to copy:", err);
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Input Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex flex-col sm:flex-row gap-2">
          <Input
            placeholder="Enter your long URL here... (e.g., https://example.com/very/long/url)"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            disabled={loading}
            className="flex-1"
            type="url"
          />
          <Button
            type="submit"
            disabled={loading || !url.trim()}
            className="sm:w-auto"
          >
            {loading ? "Shortening..." : "Shorten"}
          </Button>
        </div>
      </form>

      {/* Result Preview */}
      {result && (
        <div className="space-y-3">
          {result.error ? (
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription>{result.error}</AlertDescription>
            </Alert>
          ) : (
            <div className="space-y-3">
              <Alert className="border-green-200 bg-green-50">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">
                  Your link has been shortened successfully!
                </AlertDescription>
              </Alert>

              <Card className="p-4 bg-slate-50 border-slate-200">
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-medium text-slate-600 mb-1">
                      Original URL
                    </p>
                    <a
                      href={url || result.longUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-blue-600 hover:underline break-all"
                    >
                      {url || result.longUrl}
                    </a>
                  </div>

                  <div className="border-t border-slate-200 pt-3">
                    <p className="text-xs font-medium text-slate-600 mb-2">
                      Short URL
                    </p>
                    <div className="flex items-center gap-2">
                      <a
                        href={result.shortUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 text-sm font-mono text-blue-600 hover:underline break-all bg-white p-2 rounded border border-slate-200"
                      >
                        {result.shortUrl}
                      </a>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={handleCopy}
                        className="flex-shrink-0 bg-transparent"
                      >
                        {copied ? (
                          <Check className="w-4 h-4 text-green-600" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
