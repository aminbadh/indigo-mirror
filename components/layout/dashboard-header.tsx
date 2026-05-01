import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ChevronDown, Plus, Settings2 } from "lucide-react";

type SurveyProject = {
  id: string;
  name: string;
  status: string;
  responses: number;
};

export function DashboardHeader({
  store,
  activeProject,
  projects,
}: {
  store: string;
  activeProject: SurveyProject;
  projects: SurveyProject[];
}) {
  return (
    <header className="border-b border-border/80 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-4">
            <Image
              src="/assets/indigo_logo_dark.png"
              alt="Indigo Company"
              width={110}
              height={31}
              style={{ height: "auto" }}
              priority
            />

            <div className="hidden h-8 w-px bg-border/80 lg:block" />

            <div className="space-y-1">
              <p className="text-[11px] font-medium uppercase tracking-[0.28em] text-muted-foreground">
                Workspace
              </p>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="font-medium text-foreground">{store}</span>
                <Badge variant="secondary" className="rounded-full px-2.5 py-0.5 text-[11px]">
                  {projects.length} surveys
                </Badge>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2 border-border/80 bg-background/40">
              <Settings2 className="h-4 w-4" />
              Customize survey
            </Button>
            <Button size="sm" className="gap-2">
              <Plus className="h-4 w-4" />
              New survey
            </Button>
          </div>
        </div>

        <div className="grid gap-3 lg:grid-cols-[minmax(0,1.4fr)_repeat(2,minmax(0,1fr))]">
          <button
            type="button"
            className="flex min-w-0 items-center justify-between rounded-2xl border border-primary/25 bg-primary/10 px-4 py-4 text-left shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]"
          >
            <div className="min-w-0 space-y-1">
              <p className="text-[11px] uppercase tracking-[0.28em] text-primary/80">
                Active survey
              </p>
              <p className="truncate text-base font-semibold text-foreground">{activeProject.name}</p>
              <p className="text-sm text-muted-foreground">{activeProject.responses} responses collected</p>
            </div>
            <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
          </button>

          {projects.filter((project) => project.id !== activeProject.id).map((project) => (
            <button
              key={project.id}
              type="button"
              className="flex min-w-0 items-center justify-between rounded-2xl border border-border/80 bg-background/30 px-4 py-4 text-left transition-colors hover:bg-background/50"
            >
              <div className="min-w-0 space-y-1">
                <p className="truncate text-sm font-medium text-foreground">{project.name}</p>
                <p className="text-xs uppercase tracking-[0.22em] text-muted-foreground">{project.status}</p>
              </div>
              <Badge variant="secondary" className="rounded-full px-2.5 py-0.5 text-[11px]">
                {project.responses}
              </Badge>
            </button>
          ))}
        </div>
      </div>
      <Separator />
    </header>
  );
}
