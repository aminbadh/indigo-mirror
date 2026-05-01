import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ACTIVE_PROJECT, SURVEY_PROJECTS } from "@/components/layout/dashboard-sidebar";
import {
  AlertTriangle,
  ArrowUpRight,
  ClipboardList,
  Clock,
  Layers3,
  MessageSquare,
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
  const { label, variant } = sentimentMap[DEMO_INSIGHT.sentiment];

  return (
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-8 px-6 py-8 lg:px-8 lg:py-10">
        <section className="flex flex-col gap-4 rounded-[28px] border border-border/80 bg-card/70 p-6 shadow-[0_24px_80px_rgba(8,12,30,0.22)]">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="secondary" className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[11px] uppercase tracking-[0.24em] text-primary">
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
              <Button variant="outline" size="sm" className="gap-2 border-border/80 bg-background/40">
                <QrCode className="h-4 w-4" />
                Share QR
              </Button>
              <Button size="sm" className="gap-2">
                <Sparkles className="h-4 w-4" />
                Launch builder
              </Button>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-3 xl:grid-cols-4">
            <Card className="border border-border/70 bg-background/35 py-0">
              <CardContent className="space-y-3 px-5 py-5">
                <div className="font-label flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                  <Users className="h-3.5 w-3.5" />
                  Responses
                </div>
                <p className="text-4xl font-semibold">{DEMO_INSIGHT.responseCount}</p>
                <p className="text-sm text-muted-foreground">Collected from the active survey project.</p>
              </CardContent>
            </Card>

            <Card className="border border-border/70 bg-background/35 py-0">
              <CardContent className="space-y-3 px-5 py-5">
                <div className="font-label flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                  <TrendingDown className="h-3.5 w-3.5" />
                  Avg. score
                </div>
                <p className="text-4xl font-semibold">
                  {DEMO_INSIGHT.score}
                  <span className="ml-1 text-base font-normal text-muted-foreground">/ 5</span>
                </p>
                <ScoreBar score={DEMO_INSIGHT.score} />
              </CardContent>
            </Card>

            <Card className="border border-border/70 bg-background/35 py-0">
              <CardContent className="space-y-3 px-5 py-5">
                <div className="font-label flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                  <Layers3 className="h-3.5 w-3.5" />
                  Portfolio
                </div>
                <p className="text-4xl font-semibold">{SURVEY_PROJECTS.length}</p>
                <p className="text-sm text-muted-foreground">Surveys tracked as separate dashboard projects.</p>
              </CardContent>
            </Card>

            <Card className="border border-border/70 bg-background/35 py-0">
              <CardContent className="space-y-3 px-5 py-5">
                <div className="font-label flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />
                  Last update
                </div>
                <p className="text-2xl font-semibold">{DEMO_INSIGHT.lastUpdated}</p>
                <p className="text-sm text-muted-foreground">Insight refresh for {ACTIVE_PROJECT.name}.</p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(320px,0.9fr)]">
          <div className="space-y-6">
            <Card className="overflow-hidden border border-primary/20 py-0">
              <div className="h-1 w-full bg-primary" />

              <CardHeader className="pb-4 pt-6">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="space-y-2">
                    <p className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-widest text-muted-foreground">
                      <Sparkles className="h-3.5 w-3.5 text-primary" />
                      AI-generated insight
                    </p>
                    <CardTitle className="flex items-center gap-2.5 text-2xl">
                      <AlertTriangle className="h-5 w-5 shrink-0 text-destructive" />
                      {DEMO_INSIGHT.topIssue}
                    </CardTitle>
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {DEMO_INSIGHT.category}
                      </Badge>
                      <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
                        <Clock className="h-3.5 w-3.5" />
                        Updated {DEMO_INSIGHT.lastUpdated}
                      </p>
                    </div>
                  </div>
                  <Badge variant={variant} className="w-fit shrink-0">{label}</Badge>
                </div>
              </CardHeader>

              <CardContent className="space-y-6 pb-6">
                <Separator />

                <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(260px,0.8fr)]">
                  <div className="space-y-3">
                    <p className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                      <MessageSquare className="h-4 w-4" />
                      Customer comments ({DEMO_INSIGHT.comments.length})
                    </p>
                    <ul className="space-y-2">
                      {DEMO_INSIGHT.comments.map((comment, index) => (
                        <li
                          key={index}
                          className="flex items-start gap-3 rounded-lg border border-border bg-muted/40 px-4 py-3 text-sm"
                        >
                          <span className="mt-0.5 shrink-0 text-muted-foreground">{index + 1}.</span>
                          <span>&ldquo;{comment.text}&rdquo;</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-2xl border border-border/80 bg-background/35 p-4">
                    <p className="font-label text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                      Project focus
                    </p>
                    <p className="mt-2 text-lg font-medium text-foreground">{ACTIVE_PROJECT.focus}</p>
                    <p className="mt-3 text-sm leading-6 text-muted-foreground">
                      This survey is the current source of truth for the insight card. Future pages can branch from this same project context without changing the dashboard shell.
                    </p>
                  </div>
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
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="border border-border/80 py-0">
              <CardHeader className="pb-3 pt-6">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-label text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                      Survey selector
                    </p>
                    <CardTitle className="mt-2 text-xl">Project portfolio</CardTitle>
                  </div>
                  <Badge variant="secondary" className="rounded-full px-2.5 py-0.5 text-[11px]">
                    Multi-survey
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 pb-6">
                {SURVEY_PROJECTS.map((project) => {
                  const isActive = project.id === ACTIVE_PROJECT.id;

                  return (
                    <button
                      key={project.id}
                      type="button"
                      className={[
                        "flex w-full items-start justify-between rounded-2xl border px-4 py-4 text-left transition-colors",
                        isActive
                          ? "border-primary/30 bg-primary/10"
                          : "border-border/80 bg-background/30 hover:bg-background/50",
                      ].join(" ")}
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-foreground">{project.name}</p>
                          {isActive ? <Badge className="rounded-full px-2 py-0 text-[10px]">Active</Badge> : null}
                        </div>
                        <p className="text-sm text-muted-foreground">{project.focus}</p>
                        <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground">
                          {project.status}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <span>{project.responses}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </div>
                    </button>
                  );
                })}
              </CardContent>
            </Card>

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
                    className="rounded-2xl border border-border/80 bg-background/30 px-4 py-4"
                  >
                    <div className="flex items-start gap-3">
                      <div className="rounded-xl border border-border/80 bg-background/60 p-2.5">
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
  );
}
