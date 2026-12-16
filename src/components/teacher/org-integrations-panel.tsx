"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  CheckCircle2,
  Copy,
  ExternalLink,
  Key,
  Layers,
  Loader2,
  Plus,
  Rss,
  Trash2,
  Webhook,
} from "lucide-react";
import { toast } from "sonner";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { getPlanCapabilities } from "@/lib/tenant/plan-limits";
import type { OrgPlan } from "@/constants/roles";

interface ApiKeyRow {
  _id: string;
  name: string;
  keyPrefix: string;
  scopes: string[];
  isActive: boolean;
  lastUsedAt?: string;
  createdAt: string;
}

interface WebhookRow {
  _id: string;
  name: string;
  url: string;
  events: string[];
  secretPreview: string;
  isActive: boolean;
  lastDeliveredAt?: string;
  lastStatusCode?: number;
  lastError?: string;
}

export function OrgIntegrationsPanel({
  plan,
  orgSlug,
  canManage,
}: {
  plan: OrgPlan;
  orgSlug: string;
  canManage: boolean;
}) {
  const planCaps = getPlanCapabilities(plan);
  const [keys, setKeys] = useState<ApiKeyRow[]>([]);
  const [webhooks, setWebhooks] = useState<WebhookRow[]>([]);
  const [loading, setLoading] = useState(false);

  const [keyName, setKeyName] = useState("");
  const [creatingKey, setCreatingKey] = useState(false);
  const [revealedKey, setRevealedKey] = useState<string | null>(null);

  const [hookName, setHookName] = useState("");
  const [hookUrl, setHookUrl] = useState("");
  const [creatingHook, setCreatingHook] = useState(false);
  const [revealedSecret, setRevealedSecret] = useState<string | null>(null);
  const [origin, setOrigin] = useState("");
  const [pingingHealth, setPingingHealth] = useState(false);
  const [healthStatus, setHealthStatus] = useState<{
    status: string;
    httpStatus: number;
    latencyMs?: number;
  } | null>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (typeof window !== "undefined") {
        setOrigin(window.location.origin);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const healthUrl = `${origin}/api/health`;
  const rssUrl = `${origin}/api/updates/rss?org=${encodeURIComponent(orgSlug)}`;

  async function runHealthPing() {
    setPingingHealth(true);
    try {
      const res = await fetch("/api/health", { cache: "no-store" });
      const payload = (await res.json().catch(() => ({}))) as {
        status?: string;
        db?: { latencyMs?: number };
      };
      setHealthStatus({
        status: payload.status || (res.ok ? "ok" : "degraded"),
        httpStatus: res.status,
        latencyMs: payload.db?.latencyMs,
      });
    } catch {
      setHealthStatus({ status: "error", httpStatus: 0 });
    } finally {
      setPingingHealth(false);
    }
  }

  const loadIntegrations = useCallback(async () => {
    if (!canManage) return;
    setLoading(true);
    try {
      const [kRes, wRes] = await Promise.all([
        fetch("/api/api-keys"),
        fetch("/api/webhooks"),
      ]);
      const [kPayload, wPayload] = await Promise.all([kRes.json(), wRes.json()]);
      if (kRes.ok && kPayload.success) setKeys(kPayload.data || []);
      if (wRes.ok && wPayload.success) setWebhooks(wPayload.data || []);
    } finally {
      setLoading(false);
    }
  }, [canManage]);

  useEffect(() => {
    const timer = setTimeout(() => {
      void loadIntegrations();
    }, 0);
    return () => clearTimeout(timer);
  }, [loadIntegrations]);

  async function handleCreateKey(e: React.FormEvent) {
    e.preventDefault();
    setCreatingKey(true);
    try {
      const res = await fetch("/api/api-keys", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: keyName.trim(),
          scopes: ["catalog:read"],
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not create API key");
        return;
      }
      setRevealedKey(payload.data.plainKey);
      setKeyName("");
      toast.success("API key created");
      void loadIntegrations();
    } finally {
      setCreatingKey(false);
    }
  }

  async function handleRevokeKey(id: string) {
    const res = await fetch(`/api/api-keys/${id}`, { method: "DELETE" });
    if (res.ok) {
      setKeys((prev) => prev.filter((k) => k._id !== id));
      toast.success("API key revoked");
    }
  }

  async function handleCreateHook(e: React.FormEvent) {
    e.preventDefault();
    setCreatingHook(true);
    try {
      const res = await fetch("/api/webhooks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: hookName.trim(),
          url: hookUrl.trim(),
          events: ["test.submitted", "note.published"],
        }),
      });
      const payload = await res.json();
      if (!res.ok || !payload.success) {
        toast.error(payload.message || "Could not register webhook");
        return;
      }
      setRevealedSecret(payload.data.signingSecret);
      setHookName("");
      setHookUrl("");
      toast.success("Signed webhook endpoint registered");
      void loadIntegrations();
    } finally {
      setCreatingHook(false);
    }
  }

  async function handleToggleHook(hook: WebhookRow) {
    const res = await fetch(`/api/webhooks/${hook._id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !hook.isActive }),
    });
    if (res.ok) {
      setWebhooks((prev) =>
        prev.map((w) => (w._id === hook._id ? { ...w, isActive: !w.isActive } : w))
      );
      toast.success("Webhook status updated");
    }
  }

  async function handleDeleteHook(id: string) {
    const res = await fetch(`/api/webhooks/${id}`, { method: "DELETE" });
    if (res.ok) {
      setWebhooks((prev) => prev.filter((w) => w._id !== id));
      toast.success("Webhook removed");
    }
  }

  return (
    <div className="space-y-3 md:space-y-6">
      {/* SaaS Plan Capabilities */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base md:text-lg">
            <Layers className="h-4 w-4 text-primary" />
            Workspace Plan Tier: {planCaps.label} ({planCaps.plan})
          </CardTitle>
          <CardDescription>
            Standard capacity defaults and integration entitlements for @{orgSlug}.
          </CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4 text-xs">
          <div className="rounded-xl border border-border bg-muted/25 p-3">
            <p className="text-muted-foreground">Default Student Cap</p>
            <p className="text-base font-bold mt-0.5">{planCaps.maxStudents}</p>
          </div>
          <div className="rounded-xl border border-border bg-muted/25 p-3">
            <p className="text-muted-foreground">Default Staff Cap</p>
            <p className="text-base font-bold mt-0.5">{planCaps.maxTeachers}</p>
          </div>
          <div className="rounded-xl border border-border bg-muted/25 p-3">
            <p className="text-muted-foreground">Daily AI Allowance</p>
            <p className="text-base font-bold mt-0.5">{planCaps.dailyAiRequests} req</p>
          </div>
          <div className="rounded-xl border border-border bg-muted/25 p-3">
            <p className="text-muted-foreground">Custom Domain &amp; API</p>
            <p className="text-sm font-semibold mt-1 flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-3.5 w-3.5" />
              {planCaps.customDomainAllowed ? "Full Access" : "API + Webhooks Ready"}
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Free Uptime Monitoring & RSS Feed Discovery Helper */}
      <Card>
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="flex items-center gap-2 text-base">
                <Activity className="h-4 w-4 text-primary" />
                Uptime Monitoring &amp; RSS Feed Discovery
              </CardTitle>
              <CardDescription className="text-xs mt-1">
                Point free monitors (UptimeRobot, BetterStack, Render) to your lightweight{" "}
                <code className="font-mono">/api/health</code> endpoint or subscribe to tenant syllabus RSS updates.
              </CardDescription>
            </div>
            {healthStatus ? (
              <Badge
                variant={healthStatus.httpStatus === 200 ? "success" : "destructive"}
                className="shrink-0"
              >
                HTTP {healthStatus.httpStatus || "ERR"} · {healthStatus.status}
                {typeof healthStatus.latencyMs === "number"
                  ? ` (${healthStatus.latencyMs}ms)`
                  : ""}
              </Badge>
            ) : null}
          </div>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-border bg-muted/25 p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold flex items-center gap-1.5">
                <Activity className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                Health Monitor URL (Expect HTTP 200)
              </span>
              <Button
                type="button"
                size="sm"
                variant="outline"
                disabled={pingingHealth}
                onClick={() => void runHealthPing()}
                className="h-7 px-2.5 text-[11px]"
              >
                {pingingHealth ? (
                  <Loader2 className="h-3 w-3 animate-spin" />
                ) : (
                  <Activity className="h-3 w-3 text-primary" />
                )}
                Test Ping
              </Button>
            </div>
            <div className="flex items-center gap-1.5">
              <Input
                readOnly
                aria-label="Health Monitor URL"
                value={healthUrl}
                className="font-mono text-xs h-8"
              />
              <Button
                type="button"
                size="sm"
                variant="outline"
                aria-label="Copy Health Monitor URL"
                onClick={() => {
                  navigator.clipboard.writeText(healthUrl).then(() => {
                    toast.success("Copied health monitor URL");
                  });
                }}
                className="h-8 px-2.5 shrink-0"
              >
                <Copy className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>

          <div className="rounded-xl border border-border bg-muted/25 p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold flex items-center gap-1.5">
                <Rss className="h-3.5 w-3.5 text-amber-500" />
                Tenant Syllabus RSS Feed
              </span>
              <Button variant="ghost" size="sm" asChild className="h-7 px-2 text-[11px]">
                <a
                  href={`/api/updates/rss?org=${encodeURIComponent(orgSlug)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open Feed
                  <ExternalLink className="h-3 w-3" />
                </a>
              </Button>
            </div>
            <div className="flex items-center gap-1.5">
              <Input
                readOnly
                aria-label="Tenant RSS Feed URL"
                value={rssUrl}
                className="font-mono text-xs h-8"
              />
              <Button
                type="button"
                size="sm"
                variant="outline"
                aria-label="Copy Tenant RSS Feed URL"
                onClick={() => {
                  navigator.clipboard.writeText(rssUrl).then(() => {
                    toast.success("Copied RSS feed URL");
                  });
                }}
                className="h-8 px-2.5 shrink-0"
              >
                <Copy className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {canManage ? (
        <div className="grid gap-3 md:gap-6 lg:grid-cols-2">
          {/* REST API Keys */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Key className="h-4 w-4 text-primary" />
                Tenant REST API Keys
              </CardTitle>
              <CardDescription className="text-xs">
                Authenticate external SIS/ERP calls against{" "}
                <code className="font-mono">GET /api/v1/catalog</code> using{" "}
                <code className="font-mono">Authorization: Bearer ep_live_...</code>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <form onSubmit={handleCreateKey} className="flex gap-2">
                <div className="flex-1">
                  <Label htmlFor="api-key-name" className="sr-only">
                    API Key Label
                  </Label>
                  <Input
                    id="api-key-name"
                    placeholder="Key label (e.g. Campus ERP Sync)"
                    value={keyName}
                    onChange={(e) => setKeyName(e.target.value)}
                    required
                    minLength={2}
                  />
                </div>
                <Button type="submit" size="sm" disabled={creatingKey} className="h-10">
                  {creatingKey ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                  Generate
                </Button>
              </form>

              {revealedKey ? (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-2.5 space-y-1.5">
                  <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                    Copy API key now (shown once):
                  </p>
                  <div className="flex items-center gap-2">
                    <Input readOnly value={revealedKey} className="font-mono text-xs" />
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        navigator.clipboard.writeText(revealedKey).then(() => {
                          toast.success("Copied API key");
                        });
                      }}
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              ) : null}

              {loading ? (
                <p className="text-xs text-muted-foreground">Loading keys...</p>
              ) : keys.length === 0 ? (
                <p className="text-xs text-muted-foreground">No API keys created yet.</p>
              ) : (
                <div className="space-y-2">
                  {keys.map((k) => (
                    <div
                      key={k._id}
                      className="flex items-center justify-between gap-2 rounded-xl border border-border p-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <p className="font-semibold truncate">{k.name}</p>
                        <p className="text-muted-foreground font-mono">
                          {k.keyPrefix}••• ·{" "}
                          {format(new Date(k.createdAt), "MMM d, yyyy")}
                        </p>
                      </div>
                      <Button
                        type="button"
                        size="sm"
                        variant="ghost"
                        onClick={() => void handleRevokeKey(k._id)}
                        className="text-destructive hover:text-destructive h-8 px-2"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Signed Webhooks */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Webhook className="h-4 w-4 text-primary" />
                Signed Outgoing Webhooks
              </CardTitle>
              <CardDescription className="text-xs">
                Receive HMAC-SHA256 signed POST notifications (<code className="font-mono">X-EduPulse-Signature</code>) on <code className="font-mono">test.submitted</code> and <code className="font-mono">note.published</code>.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <form onSubmit={handleCreateHook} className="space-y-2">
                <div className="grid gap-2 sm:grid-cols-2">
                  <Input
                    placeholder="Endpoint name"
                    value={hookName}
                    onChange={(e) => setHookName(e.target.value)}
                    required
                    minLength={2}
                  />
                  <Input
                    type="url"
                    placeholder="https://hooks.example.com/edupulse"
                    value={hookUrl}
                    onChange={(e) => setHookUrl(e.target.value)}
                    required
                  />
                </div>
                <Button type="submit" size="sm" disabled={creatingHook}>
                  {creatingHook ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Plus className="h-4 w-4" />
                  )}
                  Register Webhook
                </Button>
              </form>

              {revealedSecret ? (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-2.5 space-y-1.5">
                  <p className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-300">
                    Copy signing secret now (shown once):
                  </p>
                  <div className="flex items-center gap-2">
                    <Input readOnly value={revealedSecret} className="font-mono text-xs" />
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        navigator.clipboard.writeText(revealedSecret).then(() => {
                          toast.success("Copied webhook secret");
                        });
                      }}
                    >
                      <Copy className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              ) : null}

              {webhooks.length === 0 ? (
                <p className="text-xs text-muted-foreground">No webhook endpoints registered.</p>
              ) : (
                <div className="space-y-2">
                  {webhooks.map((w) => (
                    <div
                      key={w._id}
                      className="flex items-center justify-between gap-2 rounded-xl border border-border p-2.5 text-xs"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <p className="font-semibold truncate">{w.name}</p>
                          <Badge variant="outline" className="text-[10px]">
                            {w.events.length} events
                          </Badge>
                        </div>
                        <p className="text-muted-foreground truncate font-mono">
                          {w.url}
                        </p>
                        {w.lastStatusCode || w.lastError ? (
                          <p className="text-[10px] text-muted-foreground">
                            Last delivery: {w.lastStatusCode || w.lastError}
                          </p>
                        ) : null}
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Switch
                          checked={w.isActive}
                          onCheckedChange={() => void handleToggleHook(w)}
                          aria-label={`Toggle ${w.name}`}
                        />
                        <Button
                          type="button"
                          size="sm"
                          variant="ghost"
                          onClick={() => void handleDeleteHook(w._id)}
                          className="text-destructive hover:text-destructive h-8 px-2"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      ) : null}
    </div>
  );
}
