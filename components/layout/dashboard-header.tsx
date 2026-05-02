"use client";

import { Button } from "@/components/ui/button";
import { Bell, ChevronDown, Moon, Search, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

import { SURVEY_PROJECTS } from "@/components/layout/dashboard-sidebar";

type SurveyProject = {
  id: string;
  name: string;
  status: string;
  responses: number;
};

export function DashboardHeader({
  activeProject,
  projects = SURVEY_PROJECTS,
}: {
  activeProject: SurveyProject;
  projects?: SurveyProject[];
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"recent" | "starred" | "all">("recent");
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") {
      return false;
    }

    return window.localStorage.getItem("dashboard-theme") === "dark";
  });

  const applyTheme = (useDark: boolean) => {
    const shell = document.getElementById("dashboard-shell");

    document.documentElement.classList.toggle("dark", useDark);
    if (shell) {
      shell.classList.toggle("dark", useDark);
    }
  };

  useEffect(() => {
    applyTheme(isDark);
  }, [isDark]);

  const toggleTheme = () => {
    const nextIsDark = !isDark;

    window.localStorage.setItem("dashboard-theme", nextIsDark ? "dark" : "light");
    setIsDark(nextIsDark);
  };

  return (
    <header className="border-b border-border/80 bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-6 py-3 lg:gap-6">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="relative flex h-12 min-w-0 items-center gap-3 rounded-2xl border border-primary/20 bg-primary/[0.06] px-3 text-left transition-colors hover:bg-primary/10 lg:min-w-[360px]"
        >
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">{activeProject.name}</p>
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

          <Button
            variant="outline"
            size="icon"
            className="h-12 w-12 rounded-2xl border-border/80 bg-background/40"
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>

          <Button variant="outline" size="icon" className="h-12 w-12 rounded-2xl border-border/80 bg-background/40">
            <Bell className="h-4 w-4" />
          </Button>
        </div>
      </div>
      {open
        ? createPortal(
            <div className="fixed inset-0 z-50 flex items-center justify-center">
              <div className="absolute inset-0 bg-black/60" onClick={() => setOpen(false)} />
              <div className="relative z-10 w-full max-w-4xl rounded-2xl border border-border bg-card p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h3 className="text-lg font-semibold">Select a survey</h3>
                <p className="mt-1 text-sm text-muted-foreground">Choose the survey workspace to view or manage.</p>
              </div>
            </div>

            <div className="mt-4">
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects and surveys"
                className="w-full rounded-md border border-border/80 bg-background/50 px-3 py-2 text-sm"
              />
            </div>

            <div className="mt-4 flex items-center gap-4 border-b border-border/60 pb-2">
              <button
                className={`text-sm ${tab === "recent" ? "text-primary font-medium" : "text-muted-foreground"}`}
                onClick={() => setTab("recent")}
              >
                Recent
              </button>
              <button
                className={`text-sm ${tab === "starred" ? "text-primary font-medium" : "text-muted-foreground"}`}
                onClick={() => setTab("starred")}
              >
                Starred
              </button>
              <button
                className={`text-sm ${tab === "all" ? "text-primary font-medium" : "text-muted-foreground"}`}
                onClick={() => setTab("all")}
              >
                All
              </button>
            </div>

            <div className="mt-4 max-h-72 overflow-auto">
              <table className="w-full table-fixed">
                <thead className="text-xs text-muted-foreground">
                  <tr>
                    <th className="w-1/2 text-left">Name</th>
                    <th className="w-1/4 text-left">Status</th>
                    <th className="w-1/4 text-left">Responses</th>
                  </tr>
                </thead>
                <tbody className="mt-2">
                  {projects
                    .filter((p) => p.name.toLowerCase().includes(query.toLowerCase()))
                    .map((p) => (
                      <tr
                        key={p.id}
                        className={`border-b border-border/60 ${p.id === activeProject.id ? "bg-primary/5" : "hover:bg-background/50"}`}
                      >
                        <td className="py-3 pr-4 text-sm">{p.name}</td>
                        <td className="py-3 pr-4 text-sm text-muted-foreground">{p.status}</td>
                        <td className="py-3 pr-4 text-sm text-muted-foreground">{p.responses}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>

            <div className="mt-4 flex items-center justify-end gap-3">
              <div className="flex-1 text-sm text-muted-foreground">&nbsp;</div>
              <button className="text-sm text-muted-foreground" onClick={() => setOpen(false)}>Cancel</button>
            </div>
              </div>
            </div>,
            document.body
          )
        : null}
    </header>
  );
}
