"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { ACTIVE_PROJECT, SURVEY_PROJECTS } from "@/components/layout/dashboard-sidebar";
import {
  AlertTriangle,
  ClipboardList,
  Clock,
  Layers3,
  PencilLine,
  QrCode,
  ScanLine,
  Sparkles,
  TrendingDown,
  Users,
} from "lucide-react";

const DEMO_STORE = "Zara — La Marsa";

const DEMO_INSIGHT = {
  topIssue: "Checkout waiting time",
  category: "Operations",
  sentiment: "negative" as const,
  score: 2.4,
  maxScore: 5,
  responseCount: 10,
  lastUpdated: "2 hours ago",
  comments: [
    { text: "The queue at checkout was really long, waited almost 20 minutes.", score: 1 },
    { text: "Staff were friendly but the wait to pay was just too frustrating.", score: 2 },
    { text: "Love the clothes here but checkout is always a problem at this store.", score: 2 },
  ],
  recommendation:
    "Increase staffing at checkout during peak hours (12–14h and 17–19h). Consider opening an additional register on weekends.",
};

const QUICK_ACTIONS = [
  {
    title: "Open live survey",
    description: "Preview the mobile flow customers scan in-store.",
    icon: ScanLine,
  },
  {
    title: "Edit question set",
    description: "Tune the score prompt, issue picker, and follow-up copy.",
    icon: PencilLine,
  },
  {
    title: "Review response logic",
    description: "Define how this survey rolls up into the insight card.",
    icon: ClipboardList,
  },
];

const sentimentMap = {
  negative: { label: "Negative", variant: "destructive" as const, icon: TrendingDown },
  neutral: { label: "Neutral", variant: "secondary" as const, icon: TrendingDown },
  positive: { label: "Positive", variant: "default" as const, icon: TrendingDown },
};

function ScoreBar({ score, max = 5 }: { score: number; max?: number }) {
  const pct = (score / max) * 100;
  return (
    <div className="w-full h-1.5 rounded-full bg-muted mt-2">
      <div
        className="h-1.5 rounded-full bg-destructive transition-all"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

export default function DashboardPage() {
  const projects = SURVEY_PROJECTS;
  const activeProject = ACTIVE_PROJECT;
  const { label, variant } = sentimentMap[DEMO_INSIGHT.sentiment];

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col overflow-hidden">
      <DashboardHeader activeProject={activeProject} projects={projects} />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 overflow-y-auto px-6 py-8 lg:px-8 lg:py-10">
      <section className="flex flex-col gap-4 rounded-[28px] border border-primary/15 bg-gradient-to-br from-primary/5 to-transparent p-6 shadow-[0_4px_24px_rgba(91,107,222,0.08)]">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                variant="secondary"
                className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-primary"
              >
                Overview
              </Badge>
              <Badge variant="secondary" className="rounded-full px-2.5 py-0.5 text-[11px]">
                {DEMO_STORE}
              </Badge>
            </div>
            <div className="space-y-2">
              <h1 className="max-w-3xl text-3xl font-semibold tracking-tight text-balance">
                Modern survey operations, organized as a real product workspace.
              </h1>
              <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
                The sidebar now owns navigation and project context, so each major feature can become its own page without redesigning the dashboard again.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            <Link href="/dashboard/qr-distribution">
              <Button variant="outline" size="sm" className="gap-2 border-border/80 bg-background/40">
                <QrCode className="h-4 w-4" />
                Share QR
              </Button>
            </Link>
            <Button size="sm" className="gap-2">
              <Sparkles className="h-4 w-4" />
              Launch builder
            </Button>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-4">
          <Card className="border border-border bg-card py-0">
            <CardContent className="space-y-3 px-5 py-5">
              <div className="font-label flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                <Users className="h-3.5 w-3.5" />
                Responses
              </div>
              <p className="text-4xl font-semibold text-primary">{DEMO_INSIGHT.responseCount}</p>
              <p className="text-sm text-muted-foreground">Collected from the active survey project.</p>
            </CardContent>
          </Card>

          <Card className="border border-border bg-card py-0">
            <CardContent className="space-y-3 px-5 py-5">
              <div className="font-label flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                <TrendingDown className="h-3.5 w-3.5" />
                Avg. score
              </div>
              <p className="text-4xl font-semibold text-primary">
                {DEMO_INSIGHT.score}
                <span className="ml-1 text-base font-normal text-muted-foreground">/ 5</span>
              </p>
              <ScoreBar score={DEMO_INSIGHT.score} />
            </CardContent>
          </Card>

          <Card className="border border-border bg-card py-0">
            <CardContent className="space-y-3 px-5 py-5">
              <div className="font-label flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                <Layers3 className="h-3.5 w-3.5" />
                Portfolio
              </div>
              <p className="text-4xl font-semibold text-primary">{projects.length}</p>
              <p className="text-sm text-muted-foreground">Surveys tracked as separate dashboard projects.</p>
            </CardContent>
          </Card>

          <Card className="border border-border bg-card py-0">
            <CardContent className="space-y-3 px-5 py-5">
              <div className="font-label flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                <Clock className="h-3.5 w-3.5" />
                Last update
              </div>
              <p className="text-2xl font-semibold text-primary">{DEMO_INSIGHT.lastUpdated}</p>
              <p className="text-sm text-muted-foreground">Insight refresh for {ACTIVE_PROJECT.name}.</p>
            </CardContent>
          </Card>
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.9fr)]">
        <div className="space-y-6">
          <Card className="overflow-hidden border border-primary/20 py-0">
            <div className="h-1 w-full bg-primary" />
            <CardContent className="space-y-6 p-6 lg:p-8">
              <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Badge variant={variant} className="rounded-full px-2.5 py-0.5 text-[11px] uppercase tracking-[0.22em]">
                      {label}
                    </Badge>
                    <Badge variant="secondary" className="rounded-full px-2.5 py-0.5 text-[11px]">
                      {DEMO_INSIGHT.category}
                    </Badge>
                  </div>
                  <CardTitle className="text-2xl">{DEMO_INSIGHT.topIssue}</CardTitle>
                  <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
                    This insight card is always available from seeded data so the demo stays reliable even if the QR live flow is unavailable.
                  </p>
                </div>

                <div className="rounded-2xl border border-border bg-card px-4 py-3 text-sm">
                  <p className="font-label text-[10px] uppercase tracking-[0.24em] text-muted-foreground">Active project</p>
                  <p className="mt-1 font-medium text-foreground">{activeProject.name}</p>
                  <p className="text-muted-foreground">{activeProject.status}</p>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                <div className="rounded-2xl border border-border bg-card p-4">
                  <p className="font-label text-[10px] uppercase tracking-[0.24em] text-muted-foreground">Responses</p>
                  <p className="mt-2 text-2xl font-semibold text-foreground">{DEMO_INSIGHT.responseCount}</p>
                  <p className="mt-1 text-sm text-muted-foreground">Collected this cycle.</p>
                </div>
                <div className="rounded-2xl border border-border bg-card p-4">
                  <p className="font-label text-[10px] uppercase tracking-[0.24em] text-muted-foreground">Sentiment</p>
                  <p className="mt-2 text-2xl font-semibold text-foreground">{label}</p>
                  <p className="mt-1 text-sm text-muted-foreground">Weighted from survey scores.</p>
                </div>
                <div className="rounded-2xl border border-border bg-card p-4">
                  <p className="font-label text-[10px] uppercase tracking-[0.24em] text-muted-foreground">Last refreshed</p>
                  <p className="mt-2 text-2xl font-semibold text-foreground">{DEMO_INSIGHT.lastUpdated}</p>
                  <p className="mt-1 text-sm text-muted-foreground">Demo dataset update.</p>
                </div>
              </div>

              <div className="rounded-2xl border border-primary/15 bg-primary/[0.04] p-4">
                <p className="font-label text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Project focus</p>
                <p className="mt-2 text-lg font-medium text-foreground">{activeProject.focus}</p>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  This survey is the current source of truth for the insight card. Future pages can branch from this same project context without changing the dashboard shell.
                </p>
              </div>

              <Separator />

              <div className="space-y-2">
                <p className="flex items-center gap-2 text-sm font-medium">
                  <AlertTriangle className="h-4 w-4 text-primary" />
                  Recommended action
                </p>
                <div className="rounded-lg border border-primary/25 bg-primary/10 px-4 py-4">
                  <p className="text-sm leading-relaxed">{DEMO_INSIGHT.recommendation}</p>
                </div>
              </div>

              <div className="grid gap-3 md:grid-cols-3">
                {DEMO_INSIGHT.comments.map((comment, index) => (
                  <div key={`${comment.score}-${index}`} className="rounded-2xl border border-border bg-card p-4">
                    <p className="text-sm leading-6 text-foreground">“{comment.text}”</p>
                    <ScoreBar score={comment.score} max={5} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="border border-border/80 py-0">
            <CardHeader className="pb-3 pt-6">
              <p className="font-label text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                Next surfaces
              </p>
              <CardTitle className="text-xl">What this structure unlocks</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 pb-6">
              {QUICK_ACTIONS.map((action) => (
                <div
                  key={action.title}
                  className="rounded-2xl border border-border bg-card px-4 py-4 transition-colors hover:border-primary/20"
                >
                  <div className="flex items-start gap-3">
                    <div className="rounded-xl border border-primary/15 bg-primary/[0.06] p-2.5">
                      <action.icon className="h-4 w-4 text-primary" />
                    </div>
                    <div className="space-y-1">
                      <p className="font-medium text-foreground">{action.title}</p>
                      <p className="text-sm leading-6 text-muted-foreground">{action.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </section>
      </main>
    </div>
  );
}
