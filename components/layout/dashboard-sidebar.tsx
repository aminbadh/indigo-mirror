"use client";

import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  ClipboardList,
  LayoutDashboard,
  ChevronDown,
  Plus,
  QrCode,
  Settings2,
  Sparkles,
} from "lucide-react";
import { usePathname } from "next/navigation";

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
  badge?: string;
};

const NAV_ITEMS: NavItem[] = [
  {
    label: "Overview",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Mirror AI",
    href: "/dashboard/mirror-ai",
    icon: Sparkles,
  },
  {
    label: "Survey Builder",
    href: "/dashboard/survey-builder",
    icon: ClipboardList,
  },
  {
    label: "QR & Distribution",
    href: "/dashboard/qr-distribution",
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
    name: "Checkout Customer Experience",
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
  const pathname = usePathname();
  return (
    <aside className="flex h-full w-full flex-col border-b border-border bg-muted px-5 py-5 lg:w-72 lg:border-b-0 lg:border-r lg:overflow-y-auto lg:overscroll-contain">
      <div className="flex items-center justify-between gap-3 lg:block">
        <div className="space-y-5">
          <div className="flex items-end gap-3">
            <Image
              src="/assets/indigo_logo_dark.png"
              alt="Indigo Company"
              width={100}
              height={28}
              className="block dark:hidden"
              style={{ width: "auto", height: "auto" }}
              priority
            />
            <Image
              src="/assets/indigo_logo_light.png"
              alt="Indigo Company"
              width={100}
              height={28}
              className="hidden dark:block"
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
            const isActive = pathname === item.href || (pathname.startsWith(item.href + "/") && item.href !== "/dashboard");

            return (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  "flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition-colors",
                  isActive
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

      <div className="mt-auto hidden lg:block">
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-2xl border border-border bg-card px-4 py-4 text-left transition-colors hover:bg-background/60"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
            AM
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">Aziz</p>
            <p className="truncate text-xs text-muted-foreground">Store manager</p>
          </div>
          <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
        </button>
      </div>
    </aside>
  );
}