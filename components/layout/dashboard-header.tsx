import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Bell, ChevronDown, Plus, Search, Settings2 } from "lucide-react";

type SurveyProject = {
  id: string;
  name: string;
  status: string;
  responses: number;
};

export function DashboardHeader({
  activeProject,
  projects,
}: {
  activeProject: SurveyProject;
  projects: SurveyProject[];
}) {
  const inactiveProjects = projects.filter((project) => project.id !== activeProject.id);

  return (
    <header className="border-b border-border/80 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-5">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-5">
            <button
              type="button"
              className="flex min-w-0 items-center justify-between gap-4 rounded-2xl border border-primary/20 bg-primary/[0.06] px-4 py-3 text-left transition-colors hover:bg-primary/10 lg:min-w-[340px]"
            >
              <div className="min-w-0 space-y-1">
                <p className="text-[11px] uppercase tracking-[0.28em] text-primary/80">Active survey</p>
                <p className="truncate text-sm font-semibold text-foreground">{activeProject.name}</p>
                <p className="truncate text-xs text-muted-foreground">
                  {activeProject.status} · {activeProject.responses} responses
                </p>
              </div>
              <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
            </button>
          </div>

          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="flex items-center gap-2 rounded-2xl border border-border/80 bg-background/60 px-3 py-2 text-sm text-muted-foreground">
              <Search className="h-4 w-4" />
              <span>Search surveys, comments, actions</span>
            </div>

            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" className="h-10 w-10 rounded-2xl border-border/80 bg-background/40">
                <Bell className="h-4 w-4" />
              </Button>

              <div className="flex items-center gap-3 rounded-2xl border border-border/80 bg-background/50 px-3 py-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                  AM
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-foreground">Amin</p>
                  <p className="text-xs text-muted-foreground">Store manager</p>
                </div>
                <ChevronDown className="h-4 w-4 text-muted-foreground" />
              </div>
            </div>
          </div>
        </div>

        <Separator />

        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-3">
            {inactiveProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                className="flex min-w-0 items-center justify-between gap-4 rounded-2xl border border-border/80 bg-background/30 px-4 py-3 text-left transition-colors hover:bg-background/50 lg:min-w-[240px]"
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
      </div>
    </header>
  );
}
