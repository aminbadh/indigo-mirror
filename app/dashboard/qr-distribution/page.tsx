"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { ACTIVE_PROJECT, SURVEY_PROJECTS } from "@/components/layout/dashboard-sidebar";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { buildShortCode } from "@/lib/short-links";
import { cn } from "@/lib/utils";
import { Check, Copy, ExternalLink, ScanLine, Share2 } from "lucide-react";

const CHANNEL_OPTIONS = ["In-store poster", "Counter sticker", "Receipt footer", "Instagram story"];
const LOCATION_OPTIONS = [
  "ZARA (Geant Tunis City)",
  "ZARA (Tunisia Mall, Lac)",
  "PULL&BEAR (Sfax, Mall Of Sfax)",
  "ZARA (Mall Of Sousse)",
];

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

  const [location, setLocation] = useState(LOCATION_OPTIONS[0]);
  const [channel, setChannel] = useState(CHANNEL_OPTIONS[0]);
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

  const distributionUrl = useMemo(() => {
    const params = new URLSearchParams({
      location,
      channel,
      campaign: campaignLabel,
    });
    return `/survey/${token}?${params.toString()}`;
  }, [campaignLabel, channel, location, token]);

  const shortCode = useMemo(() => buildShortCode(location, channel), [location, channel]);
  const shortUrl = useMemo(() => `/r/${shortCode}`, [shortCode]);

  const qrImageUrl = useMemo(() => {
    const payload = `${origin}${shortUrl}`;
    return `https://api.qrserver.com/v1/create-qr-code/?size=420x420&data=${encodeURIComponent(payload)}`;
  }, [origin, shortUrl]);

  const metadataPayload = useMemo(
    () => ({ label: campaignLabel, channel, surveyPath: distributionUrl, shortUrl, token }),
    [campaignLabel, channel, distributionUrl, shortUrl, token]
  );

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
                    {LOCATION_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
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
              <p className="font-label text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Live output</p>
              <CardTitle className="text-xl">QR preview</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pb-6">
              <div className="rounded-2xl border border-border bg-card p-4">
                <img
                  src={qrImageUrl}
                  alt="Generated survey QR code"
                  className="mx-auto aspect-square w-full max-w-[260px] rounded-lg border border-border bg-background p-2"
                />
              </div>

              <div className="space-y-2 text-sm text-muted-foreground">
                <p className="flex items-center gap-2 text-foreground">
                  <ScanLine className="h-4 w-4 text-primary" />
                  Token: <span className="font-medium">{token}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Share2 className="h-4 w-4 text-primary" />
                  Short: <span className="text-foreground">{shortUrl}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Share2 className="h-4 w-4 text-primary" />
                  Channel: <span className="text-foreground">{channel}</span>
                </p>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>
    </div>
  );
}