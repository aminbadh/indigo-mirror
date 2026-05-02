"use client";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { ACTIVE_PROJECT, SURVEY_PROJECTS } from "@/components/layout/dashboard-sidebar";
import { DEFAULT_STORE } from "@/lib/stores";
import {
  AlertTriangle,
  CheckCircle2,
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

const DEMO_STORE = DEFAULT_STORE.surveyName;

const SURVEY_OVERVIEW = {
  responseCount: 128,
  overallExperience: 4.2,
  navigationEase: 3.8,
  staffHelpfulness: 4.5,
  multiSectionRate: 41,
  completionRate: 92,
  lastUpdated: "12 minutes ago",
  topInsight: {
    title: "Fitting room friction is the clearest improvement theme",
    category: "Store experience",
    sentiment: "watch" as const,
    summary:
      "Shoppers rate staff highly and move through the store comfortably, but the fitting-room experience is pulling down the final impression more than any other issue.",
    recommendation:
      "Prioritize fitting-room turnaround and upkeep during busy hours, then recheck whether the overall experience score climbs without needing to change the question set.",
  },
  sectionVisits: [
    { label: "Women", count: 74, share: 58 },
    { label: "Kids", count: 48, share: 38 },
    { label: "Men", count: 42, share: 33 },
    { label: "Accessories", count: 29, share: 23 },
  ],
  improvements: [
    { label: "Fitting room", share: 34, note: "Most selected next-visit fix" },
    { label: "Collection", share: 27, note: "Assortment and sizing gaps" },
    { label: "Atmosphere", share: 21, note: "Music, comfort, and energy" },
    { label: "Waiting time", share: 18, note: "Localized queue pressure" },
  ],
  trend: [
    { label: "Mon", score: 3.9 },
    { label: "Tue", score: 4.0 },
    { label: "Wed", score: 4.1 },
    { label: "Thu", score: 4.2 },
    { label: "Fri", score: 4.0 },
    { label: "Sat", score: 4.3 },
    { label: "Sun", score: 4.4 },
  ],
  comments: [
    "Staff were warm and available, but the fitting rooms felt slow to turn over.",
    "I shopped for myself and my kids, so I moved across sections easily but expected a better cabin experience.",
    "The store felt polished overall. The only thing I would improve next time is the collection depth in a few sizes.",
  ],
};

const DASHBOARD_VIEWS = [
  {
    title: "Section mix",
    description: "See which departments were visited most often, including multi-section journeys from the same respondent.",
    icon: Layers3,
  },
  {
    title: "Store flow",
    description: "Track navigation ease separately from staff service so layout issues do not get mixed with people issues.",
    icon: ScanLine,
  },
  {
    title: "Service health",
    description: "Monitor staff helpfulness as its own KPI and compare it with the overall experience score.",
    icon: Users,
  },
  {
    title: "Improvement backlog",
    description: "Rank what shoppers most want fixed next visit, then pair it with open-text comments for context.",
    icon: ClipboardList,
  },
];

function ScoreBar({ score, max = 5 }: { score: number; max?: number }) {
  const pct = (score / max) * 100;

  return (
    <div className="mt-2 h-1.5 w-full rounded-full bg-muted">
      <div className="h-1.5 rounded-full bg-primary transition-all" style={{ width: `${pct}%` }} />
    </div>
  );
}

function HorizontalBar({
  label,
  value,
  helper,
}: {
  label: string;
  value: number;
  helper: string;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-foreground">{label}</p>
          <p className="text-xs text-muted-foreground">{helper}</p>
        </div>
        <p className="text-sm font-semibold text-primary">{value}%</p>
      </div>
      <div className="h-2 rounded-full bg-muted">
        <div className="h-2 rounded-full bg-primary" style={{ width: `${value}%` }} />
      </div>
    </div>
  );
}

function TrendBars() {
  return (
    <div className="flex items-end gap-3">
      {SURVEY_OVERVIEW.trend.map((point) => (
        <div key={point.label} className="flex flex-1 flex-col items-center gap-2">
          <div className="flex h-32 w-full items-end rounded-2xl bg-primary/[0.06] px-1.5 py-1.5">
            <div
              className="w-full rounded-xl bg-[linear-gradient(180deg,_#9aa8ff_0%,_#5b6bde_100%)]"
              style={{ height: `${(point.score / 5) * 100}%` }}
            />
          </div>
          <div className="text-center">
            <p className="text-[11px] font-medium text-foreground">{point.score.toFixed(1)}</p>
            <p className="text-[11px] text-muted-foreground">{point.label}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function DashboardPage() {
  const projects = SURVEY_PROJECTS;
  const activeProject = ACTIVE_PROJECT;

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
                  Store experience is strong overall, with fitting rooms as the main friction point.
                </h1>
                <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
                  Staff helpfulness remains a clear strength and shoppers are navigating the floor well. The biggest opportunity this week is improving fitting-room flow and readiness to lift the final experience score.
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
              <Link href="/dashboard/survey-builder">
                <Button size="sm" className="gap-2">
                  <PencilLine className="h-4 w-4" />
                  Edit questions
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <Card className="border border-border bg-card py-0">
              <CardContent className="space-y-3 px-5 py-5">
                <div className="font-label flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                  <Users className="h-3.5 w-3.5" />
                  Responses
                </div>
                <p className="text-4xl font-semibold text-primary">{SURVEY_OVERVIEW.responseCount}</p>
                <p className="text-sm text-muted-foreground">Completed in-store surveys this cycle.</p>
              </CardContent>
            </Card>

            <Card className="border border-border bg-card py-0">
              <CardContent className="space-y-3 px-5 py-5">
                <div className="font-label flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                  <Sparkles className="h-3.5 w-3.5" />
                  Overall experience
                </div>
                <p className="text-4xl font-semibold text-primary">
                  {SURVEY_OVERVIEW.overallExperience}
                  <span className="ml-1 text-base font-normal text-muted-foreground">/ 5</span>
                </p>
                <ScoreBar score={SURVEY_OVERVIEW.overallExperience} />
              </CardContent>
            </Card>

            <Card className="border border-border bg-card py-0">
              <CardContent className="space-y-3 px-5 py-5">
                <div className="font-label flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                  <ScanLine className="h-3.5 w-3.5" />
                  Navigation ease
                </div>
                <p className="text-4xl font-semibold text-primary">
                  {SURVEY_OVERVIEW.navigationEase}
                  <span className="ml-1 text-base font-normal text-muted-foreground">/ 5</span>
                </p>
                <ScoreBar score={SURVEY_OVERVIEW.navigationEase} />
              </CardContent>
            </Card>

            <Card className="border border-border bg-card py-0">
              <CardContent className="space-y-3 px-5 py-5">
                <div className="font-label flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Staff helpfulness
                </div>
                <p className="text-4xl font-semibold text-primary">
                  {SURVEY_OVERVIEW.staffHelpfulness}
                  <span className="ml-1 text-base font-normal text-muted-foreground">/ 5</span>
                </p>
                <ScoreBar score={SURVEY_OVERVIEW.staffHelpfulness} />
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
                      <Badge className="rounded-full bg-primary text-primary-foreground">Top signal</Badge>
                      <Badge variant="secondary" className="rounded-full px-2.5 py-0.5 text-[11px]">
                        {SURVEY_OVERVIEW.topInsight.category}
                      </Badge>
                    </div>
                    <CardTitle className="text-2xl">{SURVEY_OVERVIEW.topInsight.title}</CardTitle>
                    <p className="max-w-2xl text-sm leading-6 text-muted-foreground">
                      {SURVEY_OVERVIEW.topInsight.summary}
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
                    <p className="font-label text-[10px] uppercase tracking-[0.24em] text-muted-foreground">Multi-section visits</p>
                    <p className="mt-2 text-2xl font-semibold text-foreground">{SURVEY_OVERVIEW.multiSectionRate}%</p>
                    <p className="mt-1 text-sm text-muted-foreground">Respondents who selected more than one department.</p>
                  </div>
                  <div className="rounded-2xl border border-border bg-card p-4">
                    <p className="font-label text-[10px] uppercase tracking-[0.24em] text-muted-foreground">Completion rate</p>
                    <p className="mt-2 text-2xl font-semibold text-foreground">{SURVEY_OVERVIEW.completionRate}%</p>
                    <p className="mt-1 text-sm text-muted-foreground">Customers finishing the full survey including the open response.</p>
                  </div>
                  <div className="rounded-2xl border border-border bg-card p-4">
                    <p className="font-label text-[10px] uppercase tracking-[0.24em] text-muted-foreground">Last refreshed</p>
                    <p className="mt-2 text-2xl font-semibold text-foreground">{SURVEY_OVERVIEW.lastUpdated}</p>
                    <p className="mt-1 text-sm text-muted-foreground">Seeded demo insight update.</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-primary/15 bg-primary/[0.04] p-4">
                  <p className="font-label text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Recommended action</p>
                  <p className="mt-2 text-lg font-medium text-foreground">{SURVEY_OVERVIEW.topInsight.recommendation}</p>
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    This recommendation comes directly from the combination of the improvement-choice question, the overall score, and the written feedback shoppers leave at the end.
                  </p>
                </div>

                <Separator />

                <div className="space-y-3">
                  <p className="flex items-center gap-2 text-sm font-medium">
                    <AlertTriangle className="h-4 w-4 text-primary" />
                    Recent shopper comments
                  </p>
                  <div className="grid gap-3 md:grid-cols-3">
                    {SURVEY_OVERVIEW.comments.map((comment, index) => (
                      <div key={`${index}-${comment.slice(0, 16)}`} className="rounded-2xl border border-border bg-card p-4">
                        <p className="text-sm leading-6 text-foreground">“{comment}”</p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="border border-border/80 py-0">
                <CardHeader className="pb-3 pt-6">
                  <p className="font-label text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Section visits</p>
                  <CardTitle className="text-xl">Where shoppers spent time</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pb-6">
                  <p className="text-sm leading-6 text-muted-foreground">
                    The first question is multi-select, so these numbers show visit overlap rather than a forced single choice.
                  </p>
                  {SURVEY_OVERVIEW.sectionVisits.map((section) => (
                    <HorizontalBar
                      key={section.label}
                      label={section.label}
                      value={section.share}
                      helper={`${section.count} mentions`}
                    />
                  ))}
                </CardContent>
              </Card>

              <Card className="border border-border/80 py-0">
                <CardHeader className="pb-3 pt-6">
                  <p className="font-label text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Improvement demand</p>
                  <CardTitle className="text-xl">What shoppers want improved next</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 pb-6">
                  {SURVEY_OVERVIEW.improvements.map((item) => (
                    <HorizontalBar
                      key={item.label}
                      label={item.label}
                      value={item.share}
                      helper={item.note}
                    />
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="space-y-6">
            <Card className="border border-border/80 py-0">
              <CardHeader className="pb-3 pt-6">
                <p className="font-label text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                  Experience trend
                </p>
                <CardTitle className="text-xl">Daily overall score</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pb-6">
                <TrendBars />
                <p className="text-sm leading-6 text-muted-foreground">
                  A simple daily trend is enough to show whether changes in staffing, floor support, or fitting-room operations are moving the customer experience in the right direction.
                </p>
              </CardContent>
            </Card>

            <Card className="border border-border/80 py-0">
              <CardHeader className="pb-3 pt-6">
                <p className="font-label text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                  Dashboard views
                </p>
                <CardTitle className="text-xl">What this survey unlocks</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 pb-6">
                {DASHBOARD_VIEWS.map((view) => (
                  <div
                    key={view.title}
                    className="rounded-2xl border border-border bg-card px-4 py-4 transition-colors hover:border-primary/20"
                  >
                    <div className="flex items-start gap-3">
                      <div className="rounded-xl border border-primary/15 bg-primary/[0.06] p-2.5">
                        <view.icon className="h-4 w-4 text-primary" />
                      </div>
                      <div className="space-y-1">
                        <p className="font-medium text-foreground">{view.title}</p>
                        <p className="text-sm leading-6 text-muted-foreground">{view.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border border-border/80 py-0">
              <CardHeader className="pb-3 pt-6">
                <p className="font-label text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                  Survey coverage
                </p>
                <CardTitle className="text-xl">Signals being collected now</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 pb-6 text-sm text-muted-foreground">
                <p className="flex items-center gap-2 text-foreground">
                  <ClipboardList className="h-4 w-4 text-primary" />
                  Section visited, including multi-department journeys.
                </p>
                <p className="flex items-center gap-2 text-foreground">
                  <ScanLine className="h-4 w-4 text-primary" />
                  Ease of navigating the store layout.
                </p>
                <p className="flex items-center gap-2 text-foreground">
                  <Users className="h-4 w-4 text-primary" />
                  Staff helpfulness as a dedicated service metric.
                </p>
                <p className="flex items-center gap-2 text-foreground">
                  <TrendingDown className="h-4 w-4 text-primary" />
                  Improvement demand by category for the next visit.
                </p>
                <p className="flex items-center gap-2 text-foreground">
                  <Clock className="h-4 w-4 text-primary" />
                  Overall experience plus open-text context.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
}
