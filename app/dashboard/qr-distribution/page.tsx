"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { ACTIVE_PROJECT, SURVEY_PROJECTS } from "@/components/layout/dashboard-sidebar";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { buildShortCode } from "@/lib/short-links";
import { DEFAULT_STORE, STORES } from "@/lib/stores";
import { cn } from "@/lib/utils";
import { Check, Copy, ExternalLink, ScanLine, Share2 } from "lucide-react";

const CHANNEL_OPTIONS = ["In-store poster", "Counter sticker", "Receipt footer", "Instagram story"];

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 28);
}

export default function QrDistributionPage() {
  const projects = SURVEY_PROJECTS;
  const activeProject = ACTIVE_PROJECT;

  const [location, setLocation] = useState(DEFAULT_STORE.label);
  const [channel, setChannel] = useState(CHANNEL_OPTIONS[0]);
  const [productCodes, setProductCodes] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [previewMode, setPreviewMode] = useState<"short" | "full">("short");
  const [justCopied, setJustCopied] = useState(false);
  const origin = useSyncExternalStore(
    () => () => {},
    () => window.location.origin,
    () => ""
  );

  const campaignLabel = useMemo(() => `${location} - ${channel}`, [location, channel]);

  const token = useMemo(() => {
    const base = slugify(campaignLabel) || "checkout-recovery";
    return `${base}-v1`;
  }, [campaignLabel]);

  const parsedProductCodes = useMemo(
    () =>
      productCodes
        .split(",")
        .map((code) => code.trim())
        .filter(Boolean),
    [productCodes]
  );

  const distributionUrl = useMemo(() => {
    const params = new URLSearchParams();
    params.set("location", location);
    params.set("channel", channel);
    params.set("campaign", campaignLabel);

    if (parsedProductCodes.length > 0) {
      params.set("productCodes", parsedProductCodes.join(","));
    }

    if (email.trim()) {
      params.set("email", email.trim());
    }

    if (phone.trim()) {
      params.set("phone", phone.trim());
    }

    return `/survey/${token}?${params.toString()}`;
  }, [campaignLabel, channel, email, location, parsedProductCodes, phone, token]);

  const shortCode = useMemo(() => buildShortCode(location, channel), [location, channel]);
  const shortUrl = useMemo(() => {
    const query = distributionUrl.split("?")[1];
    return query ? `/r/${shortCode}?${query}` : `/r/${shortCode}`;
  }, [distributionUrl, shortCode]);
  const shortUrlClean = useMemo(() => `/r/${shortCode}`, [shortCode]);
  const previewUrl = useMemo(
    () => (previewMode === "short" ? shortUrlClean : distributionUrl),
    [distributionUrl, previewMode, shortUrlClean]
  );

  const qrImageUrl = useMemo(() => {
    const payload = `${origin}${previewUrl}`;
    return `https://api.qrserver.com/v1/create-qr-code/?size=420x420&data=${encodeURIComponent(payload)}`;
  }, [origin, previewUrl]);

  const metadataPayload = useMemo(() => {
    const identity: { email?: string; phone?: string } = {};

    if (email.trim()) {
      identity.email = email.trim();
    }

    if (phone.trim()) {
      identity.phone = phone.trim();
    }

    return {
      label: campaignLabel,
      location,
      channel,
      productCodes: parsedProductCodes,
      identity,
      surveyPath: distributionUrl,
      shortUrl,
      token,
    };
  }, [campaignLabel, channel, distributionUrl, email, location, parsedProductCodes, phone, shortUrl, token]);

  const copySurveyPath = async () => {
    try {
      await navigator.clipboard.writeText(distributionUrl);
      setJustCopied(true);
      window.setTimeout(() => setJustCopied(false), 1400);
    } catch {
      setJustCopied(false);
    }
  };

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col overflow-hidden">
      <DashboardHeader activeProject={activeProject} projects={projects} />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 overflow-y-auto px-6 py-8 lg:px-8 lg:py-10">
        <section className="flex flex-col gap-4 rounded-[28px] border border-primary/15 bg-gradient-to-br from-primary/5 to-transparent p-6 shadow-[0_4px_24px_rgba(91,107,222,0.08)]">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="secondary"
                className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-primary"
              >
                QR & Distribution
              </Badge>
              <Badge variant="secondary" className="rounded-full px-2.5 py-0.5 text-[11px]">
                {activeProject.name}
              </Badge>
            </div>

            <h1 className="text-3xl font-semibold tracking-tight text-balance">
              Generate QR codes with metadata
            </h1>
            <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
              Create one survey QR per location or channel, then track where responses came from using URL metadata.
            </p>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[minmax(0,1.4fr)_minmax(340px,1fr)]">
          <Card className="border border-border/80 py-0">
            <CardHeader className="pt-6 pb-3">
              <p className="font-label text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Campaign setup</p>
              <CardTitle className="text-xl">QR configuration</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pb-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="location">Location metadata</Label>
                  <select
                    id="location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="h-10 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    {STORES.map((store) => (
                      <option key={store.id} value={store.label}>
                        {store.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="channel">Distribution channel</Label>
                  <select
                    id="channel"
                    value={channel}
                    onChange={(e) => setChannel(e.target.value)}
                    className="h-10 w-full rounded-lg border border-input bg-transparent px-2.5 py-1 text-sm outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    {CHANNEL_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="product-codes">Product codes</Label>
                  <Input
                    id="product-codes"
                    value={productCodes}
                    onChange={(e) => setProductCodes(e.target.value)}
                    placeholder="e.g. 302918, 483020, 771245"
                    className="h-10"
                  />
                  <p className="text-xs text-muted-foreground">
                    Optional. Use comma-separated codes for now. Later this can be populated directly from the cashier flow.
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Customer email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Optional email"
                    className="h-10"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Customer phone</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Optional phone number"
                    className="h-10"
                  />
                </div>
              </div>

              <div className="rounded-xl border border-border bg-background/30 p-3">
                <p className="font-label text-[10px] uppercase tracking-[0.24em] text-muted-foreground">Metadata payload</p>
                <pre className="mt-2 overflow-x-auto text-xs leading-5 text-foreground">
                  {JSON.stringify(metadataPayload, null, 2)}
                </pre>
              </div>

              <div className="flex flex-wrap gap-2">
                <Button variant="outline" onClick={copySurveyPath} className="gap-2 border-border/80 bg-background/40">
                  {justCopied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {justCopied ? "Copied" : "Copy full URL"}
                </Button>
                <Link
                  href={shortUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(buttonVariants({ variant: "outline" }), "gap-2 border-border/80 bg-background/40")}
                >
                  <ExternalLink className="h-4 w-4" />
                  Open short URL
                </Link>
                <Link
                  href={distributionUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(buttonVariants({ variant: "outline" }), "gap-2 border-border/80 bg-background/40")}
                >
                  <ExternalLink className="h-4 w-4" />
                  Open full survey
                </Link>
              </div>
            </CardContent>
          </Card>

          <Card className="border border-border/80 py-0">
            <CardHeader className="pt-6 pb-3">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="font-label text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Live output</p>
                  <CardTitle className="text-xl">QR preview</CardTitle>
                </div>
                <div className="inline-flex items-center gap-1 rounded-full border border-border bg-background/60 p-1">
                  {(["short", "full"] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setPreviewMode(mode)}
                      className={cn(
                        "rounded-full px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] transition-all",
                        previewMode === mode
                          ? "bg-primary text-primary-foreground shadow-sm"
                          : "text-muted-foreground hover:bg-background hover:text-foreground"
                      )}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-4 pb-6">
              <div className="rounded-2xl border border-border bg-card p-4">
                <img
                  src={qrImageUrl}
                  alt="Generated survey QR code"
                  className="mx-auto aspect-square w-full max-w-[260px] rounded-lg border border-border bg-background p-2"
                />
              </div>

              <div className="rounded-xl border border-border bg-background/30 p-3">
                <p className="font-label text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                  {previewMode === "short" ? "Short URL preview" : "Full URL preview"}
                </p>
                <p className="mt-2 break-all text-xs leading-5 text-foreground">{previewUrl}</p>
                <p className="mt-2 text-xs text-muted-foreground">
                  {previewMode === "short"
                    ? "Use this mode to show the clean stable QR destination your shortener will own."
                    : "Use this mode to show how the full survey URL changes as metadata is added."}
                </p>
              </div>

              <div className="space-y-2 text-sm text-muted-foreground">
                <p className="flex items-center gap-2 text-foreground">
                  <ScanLine className="h-4 w-4 text-primary" />
                  Token: <span className="font-medium">{token}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Share2 className="h-4 w-4 text-primary" />
                  Short: <span className="text-foreground">{shortUrlClean}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Share2 className="h-4 w-4 text-primary" />
                  Channel: <span className="text-foreground">{channel}</span>
                </p>
                {parsedProductCodes.length > 0 ? (
                  <p className="flex items-center gap-2">
                    <Share2 className="h-4 w-4 text-primary" />
                    Product codes: <span className="text-foreground">{parsedProductCodes.join(", ")}</span>
                  </p>
                ) : null}
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}
