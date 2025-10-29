"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Copy, Check, ExternalLink, BarChart3 } from "lucide-react";

export default function LinksList({ links = [], onRefresh, loading = false }) {
  const [copiedId, setCopiedId] = useState(null);

  const handleCopy = async (url, id) => {
    try {
      await navigator.clipboard.writeText(url);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error("Failed to copy:", err);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-slate-500">Loading your links...</div>
      </div>
    );
  }

  if (links.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <BarChart3 className="w-12 h-12 text-slate-300 mb-3" />
        <p className="text-slate-600 font-medium">No links created yet</p>
        <p className="text-slate-500 text-sm">
          Create your first short link to get started
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-600">
            Total links:{" "}
            <span className="font-semibold text-slate-900">{links.length}</span>
          </p>
        </div>
        <Button onClick={onRefresh} variant="outline" size="sm">
          Refresh
        </Button>
      </div>

      <div className="grid gap-3">
        {links.map((link) => {
          const shortUrl = link.shortId
            ? `${import.meta.env.VITE_BACKEND_URL || ""}/${link.shortId}`
            : link.shortUrl || "#";
          const clicks =
            typeof link.clickCount === "number"
              ? link.clickCount
              : link.clicks ?? link.visits ?? 0;
          const created = link.createdAt;
          const lastClickedAt = link.lastClickedAt;
          const createdDate = created
            ? new Date(created).toLocaleDateString()
            : "-";
          const createdTime = created
            ? new Date(created).toLocaleTimeString()
            : "";
          const lastClickedDate = lastClickedAt
            ? new Date(lastClickedAt).toLocaleDateString()
            : "-";
          const lastClickedTime = lastClickedAt
            ? new Date(lastClickedAt).toLocaleTimeString()
            : "";

          return (
            <Card
              key={link._id || link.shortId}
              className="p-4 hover:shadow-md transition-shadow"
            >
              <div className="space-y-3">
                {/* Top Row: Short URL and Copy Button */}
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-slate-500 mb-1">
                      Short URL
                    </p>
                    <div className="flex items-center gap-2">
                      <a
                        href={shortUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-mono text-blue-600 hover:underline break-all flex-1"
                      >
                        {shortUrl}
                      </a>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() =>
                          handleCopy(shortUrl, link._id || link.shortId)
                        }
                        className="flex-shrink-0"
                      >
                        {copiedId === (link._id || link.shortId) ? (
                          <Check className="w-4 h-4 text-green-600" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </Button>
                      <a
                        href={shortUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-shrink-0"
                      >
                        <Button size="sm" variant="ghost">
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Middle Row: Original URL */}
                <div className="border-t border-slate-200 pt-3">
                  <p className="text-xs font-medium text-slate-500 mb-1">
                    Original URL
                  </p>
                  <a
                    href={link.longUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-slate-700 hover:text-blue-600 break-all line-clamp-2"
                  >
                    {link.longUrl}
                  </a>
                </div>

                {/* Bottom Row: Stats and Metadata */}
                <div className="border-t border-slate-200 pt-3 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <Badge
                      variant="secondary"
                      className="flex items-center gap-1"
                    >
                      <span className="text-xs">Clicks:</span>
                      <span className="font-semibold">{clicks}</span>
                    </Badge>
                    <div className="flex items-center gap-2 relative p-2 px-5 rounded-md shadow-lg border-2 border-gray-500/20">
                      <span className="text-xs font-medium absolute -top-3 -left-4 bg-black text-white rounded-full p-1 scale-75">Created At:</span>
                      <div className="text-xs text-slate-500">
                        <p>{createdDate}</p>
                        {createdTime && (
                          <p className="text-slate-400">{createdTime}</p>
                        )}
                      </div>
                    </div>
                    {lastClickedAt &&<div className="flex items-center gap-2 relative p-2 px-5 rounded-md shadow-lg border-2 border-gray-500/20">
                      <span className="text-xs font-medium absolute -top-3 -left-4 bg-black text-white rounded-full p-1 scale-75">Last click on:</span>
                      <div className="text-xs text-slate-500">
                        <p>{lastClickedDate}</p>
                        {lastClickedAt && (
                          <p className="text-slate-400">{lastClickedTime}</p>
                        )}
                      </div>
                    </div>}
                  </div>
                  {link.createdByIp && (
                    <div className="text-xs text-slate-400">
                      IP: {link.createdByIp}
                    </div>
                  )}
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
