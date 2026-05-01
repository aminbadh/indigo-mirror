import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  BarChart3,
  ClipboardList,
  LayoutDashboard,
  MessageSquareQuote,
  Plus,
  QrCode,
  Settings2,
  Sparkles,
} from "lucide-react";

type SurveyProject = {
  id: string;
  name: string;
  status: string;
  responses: number;
  focus: string;
};

type NavItem = {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  active?: boolean;
  badge?: string;
};

const NAV_ITEMS: NavItem[] = [
  {
    label: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
    active: true,
  },
  {
    label: "Survey Builder",
    href: "#",
    icon: ClipboardList,
    badge: "Soon",
  },
  {
    label: "Responses",
    href: "#",
    icon: MessageSquareQuote,
  },
  {
    label: "Insights",
    href: "#",
    icon: Sparkles,
  },
  {
    label: "QR & Distribution",
    href: "#",
    icon: QrCode,
  },
  {
    label: "Settings",
    href: "#",
    icon: Settings2,
  },
];

export const SURVEY_PROJECTS: SurveyProject[] = [
  {
    id: "checkout-recovery",
    name: "Checkout Recovery Pulse",
    status: "Live now",
    responses: 10,
    focus: "Queue time and payment flow",
  },
  {
    id: "fitting-room",
    name: "Fitting Room Experience",
    status: "Draft",
    responses: 0,
    focus: "Cabin cleanliness and wait time",
  },
  {
    id: "staff-welcome",
    name: "Staff Welcome Quality",
    status: "Scheduled",
    responses: 0,
    focus: "Greeting, availability, and support",
  },
];

export const ACTIVE_PROJECT = SURVEY_PROJECTS[0];

export function DashboardSidebar() {
  return (
    <aside className="flex w-full flex-col border-b border-border bg-muted px-5 py-5 lg:min-h-screen lg:w-72 lg:border-b-0 lg:border-r">
      <div className="flex items-center justify-between gap-3 lg:block">
        <div className="space-y-5">
          <div className="flex items-end gap-3">
            <Image
              src="/assets/indigo_logo_dark.png"
              alt="Indigo Company"
              width={100}
              height={28}
              style={{ width: "auto", height: "auto" }}
              priority
            />
            <div className="pb-0.5">
              <p className="font-label text-[9px] uppercase tracking-[0.28em] text-muted-foreground">
                Indigo Mirror
              </p>
              <p className="text-[11px] text-muted-foreground/70">Customer insight workspace</p>
            </div>
          </div>
        </div>

        <Button size="sm" className="gap-2 lg:hidden">
          <Plus className="h-4 w-4" />
          New survey
        </Button>
      </div>

      <div className="mt-6 hidden lg:block">
        <p className="font-label mb-2 text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
          Navigation
        </p>
        <nav className="space-y-0.5">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-colors",
                  item.active
                    ? "bg-primary/10 font-medium text-primary"
                    : "text-muted-foreground hover:bg-card hover:text-foreground"
                )}
              >
                <span className="flex items-center gap-3">
                  <Icon className="h-4 w-4" />
                  {item.label}
                </span>
                {item.badge ? (
                  <Badge variant="secondary" className="rounded-full px-2 py-0 text-[10px]">
                    {item.badge}
                  </Badge>
                ) : null}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-6 hidden lg:block">
        <div className="rounded-2xl border border-border bg-card p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="font-label text-[10px] uppercase tracking-[0.28em] text-muted-foreground">
                Survey portfolio
              </p>
              <p className="mt-1 text-sm font-medium text-foreground">{SURVEY_PROJECTS.length} projects</p>
            </div>
            <BarChart3 className="h-4 w-4 text-primary" />
          </div>

          <div className="mt-3 space-y-1.5">
            {SURVEY_PROJECTS.map((project) => (
              <button
                key={project.id}
                type="button"
                className={cn(
                  "flex w-full items-center justify-between rounded-xl border px-3 py-2.5 text-left transition-colors",
                  project.id === ACTIVE_PROJECT.id
                    ? "border-primary/20 bg-primary/[0.06] text-primary"
                    : "border-transparent hover:border-border hover:bg-muted"
                )}
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">{project.name}</p>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                    {project.status}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground">{project.responses}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-auto hidden lg:block">
        <div className="rounded-2xl border border-border bg-card p-4">
          <p className="text-sm font-medium text-foreground">Ready for more pages</p>
          <p className="mt-1.5 text-xs leading-5 text-muted-foreground">
            Overview, Builder, Responses, Insights, QR, and Settings as separate routes.
          </p>
          <Button className="mt-3 w-full gap-2" size="sm">
            <Plus className="h-4 w-4" />
            Create survey
          </Button>
        </div>
      </div>
    </aside>
  );
}