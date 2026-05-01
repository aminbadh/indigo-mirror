import { Button } from "@/components/ui/button";
import { Bell, ChevronDown, Search } from "lucide-react";

type SurveyProject = {
  id: string;
  name: string;
  status: string;
  responses: number;
};

export function DashboardHeader({
  activeProject,
}: {
  activeProject: SurveyProject;
}) {
  return (
    <header className="border-b border-border/80 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-6 py-3 lg:gap-6">
        <button
          type="button"
          className="relative flex h-12 min-w-0 items-center gap-3 rounded-2xl border border-primary/20 bg-primary/[0.06] px-3 text-left transition-colors hover:bg-primary/10 lg:min-w-[360px]"
        >
          <div className="min-w-0 flex-1 flex flex-col items-start justify-center">
            <p className="text-[10px] uppercase tracking-[0.28em] text-primary/80 text-left">Active survey</p>
            <p className="truncate text-sm font-medium text-foreground text-left">{activeProject.name}</p>
          </div>
          <div className="flex items-center">
            <ChevronDown className="h-4 w-4 shrink-0 text-muted-foreground" />
          </div>
        </button>

        <div className="flex min-w-0 flex-1 items-center justify-end gap-3">
          <div className="hidden min-w-0 h-12 flex-1 items-center gap-2 rounded-2xl border border-border/80 bg-background/60 px-4 text-sm text-muted-foreground lg:flex lg:max-w-md">
            <Search className="h-4 w-4 shrink-0" />
            <span className="truncate">Search surveys, comments, actions</span>
          </div>

          <Button variant="outline" size="icon" className="h-12 w-12 rounded-2xl border-border/80 bg-background/40">
            <Bell className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
