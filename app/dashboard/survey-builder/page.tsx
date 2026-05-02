"use client";

import { useMemo, useState } from "react";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { ACTIVE_PROJECT, SURVEY_PROJECTS } from "@/components/layout/dashboard-sidebar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  ArrowDown,
  ArrowUp,
  ChevronRight,
  ClipboardList,
  Copy,
  Angry,
  Frown,
  GripVertical,
  Meh,
  Plus,
  Smile,
  SmilePlus,
  Trash2,
  Type,
} from "lucide-react";

type QuestionKind = "multiple-choice" | "scale" | "open-text";

type Question = {
  id: string;
  kind: QuestionKind;
  title: string;
  description: string;
  required: boolean;
  options?: string[];
  scaleMin?: number;
  scaleMax?: number;
  placeholder?: string;
};

const QUESTION_TEMPLATES: Record<QuestionKind, Omit<Question, "id">> = {
  "multiple-choice": {
    kind: "multiple-choice",
    title: "What could have been better?",
    description: "Let shoppers pick the main issue they noticed.",
    required: true,
    options: ["Checkout / waiting time", "Staff behaviour", "Stock availability", "Store ambiance"],
  },
  scale: {
    kind: "scale",
    title: "How satisfied were you today?",
    description: "A quick 5-point satisfaction check with icon labels.",
    required: true,
    scaleMin: 1,
    scaleMax: 5,
  },
  "open-text": {
    kind: "open-text",
    title: "Tell us more",
    description: "Optional free-text feedback for context.",
    required: false,
    placeholder: "Write your feedback here...",
  },
};

const QUESTION_LIBRARY = [
  {
    kind: "scale" as const,
    label: "Scale question",
    icon: Smile,
    description: "Satisfaction with icon faces",
  },
  {
    kind: "multiple-choice" as const,
    label: "Multiple choice",
    icon: ClipboardList,
    description: "Pick one issue from a list",
  },
  {
    kind: "open-text" as const,
    label: "Open text",
    icon: Type,
    description: "Short or long written answers",
  },
];

const MOOD_STEPS = [
  { value: 1, label: "Very unhappy", icon: Angry },
  { value: 2, label: "Unhappy", icon: Frown },
  { value: 3, label: "Okay", icon: Meh },
  { value: 4, label: "Happy", icon: Smile },
  { value: 5, label: "Very happy", icon: SmilePlus },
];

function makeId(prefix: string) {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
}

function createQuestion(kind: QuestionKind): Question {
  return {
    id: makeId(kind),
    ...QUESTION_TEMPLATES[kind],
  };
}

function moveItem<T>(items: T[], from: number, to: number) {
  if (to < 0 || to >= items.length) return items;
  const next = [...items];
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}

export default function SurveyBuilderPage() {
  const projects = SURVEY_PROJECTS;
  const activeProject = ACTIVE_PROJECT;

  const [title, setTitle] = useState("Customer Experience Survey");
  const [intro, setIntro] = useState("A short form for store visitors. Build and reorder the questions below.");
  const [questions, setQuestions] = useState<Question[]>([
    createQuestion("scale"),
    createQuestion("multiple-choice"),
    createQuestion("open-text"),
  ]);

  const activeCount = useMemo(() => questions.filter((question) => question.required).length, [questions]);

  const addQuestion = (kind: QuestionKind) => {
    setQuestions((current) => [...current, createQuestion(kind)]);
  };

  const updateQuestion = (id: string, patch: Partial<Question>) => {
    setQuestions((current) => current.map((question) => (question.id === id ? { ...question, ...patch } : question)));
  };

  const updateOption = (questionId: string, optionIndex: number, value: string) => {
    setQuestions((current) =>
      current.map((question) => {
        if (question.id !== questionId || !question.options) return question;
        const options = [...question.options];
        options[optionIndex] = value;
        return { ...question, options };
      })
    );
  };

  const addOption = (questionId: string) => {
    setQuestions((current) =>
      current.map((question) => {
        if (question.id !== questionId || !question.options) return question;
        return { ...question, options: [...question.options, `Option ${question.options.length + 1}`] };
      })
    );
  };

  const removeOption = (questionId: string, optionIndex: number) => {
    setQuestions((current) =>
      current.map((question) => {
        if (question.id !== questionId || !question.options) return question;
        return { ...question, options: question.options.filter((_, index) => index !== optionIndex) };
      })
    );
  };

  const duplicateQuestion = (questionId: string) => {
    setQuestions((current) => {
      const index = current.findIndex((question) => question.id === questionId);
      if (index < 0) return current;
      const source = current[index];
      const duplicate: Question = {
        ...source,
        id: makeId(source.kind),
        title: `${source.title} (copy)`,
        options: source.options ? [...source.options] : undefined,
      };
      const next = [...current];
      next.splice(index + 1, 0, duplicate);
      return next;
    });
  };

  const deleteQuestion = (questionId: string) => {
    setQuestions((current) => current.filter((question) => question.id !== questionId));
  };

  const moveQuestion = (questionId: string, direction: -1 | 1) => {
    setQuestions((current) => {
      const index = current.findIndex((question) => question.id === questionId);
      if (index < 0) return current;
      return moveItem(current, index, index + direction);
    });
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
                Survey Builder
              </Badge>
              <Badge variant="secondary" className="rounded-full px-2.5 py-0.5 text-[11px]">
                {activeProject.name}
              </Badge>
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-balance">
              Build a survey like a form editor
            </h1>
            <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
              Add question blocks, edit the text inline, and move things around with simple controls. Use multiple choice, emoji-based satisfaction scales, and open text fields.
            </p>
          </div>
        </section>

        <section className="grid gap-6 xl:grid-cols-[minmax(0,1.45fr)_minmax(320px,0.85fr)]">
          <div className="space-y-6">
            <Card className="border border-border/80 py-0">
              <CardHeader className="pt-6 pb-3">
                <p className="font-label text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Form settings</p>
                <CardTitle className="text-xl">Survey header</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pb-6">
                <div className="space-y-2">
                  <Label htmlFor="survey-title">Form title</Label>
                  <Input id="survey-title" value={title} onChange={(e) => setTitle(e.target.value)} className="h-10" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="survey-intro">Intro text</Label>
                  <Textarea id="survey-intro" value={intro} onChange={(e) => setIntro(e.target.value)} className="min-h-24" />
                </div>
                <div className="grid gap-3 md:grid-cols-3">
                  <div className="rounded-2xl border border-border bg-card p-4">
                    <p className="font-label text-[10px] uppercase tracking-[0.24em] text-muted-foreground">Questions</p>
                    <p className="mt-2 text-2xl font-semibold text-foreground">{questions.length}</p>
                  </div>
                  <div className="rounded-2xl border border-border bg-card p-4">
                    <p className="font-label text-[10px] uppercase tracking-[0.24em] text-muted-foreground">Required</p>
                    <p className="mt-2 text-2xl font-semibold text-foreground">{activeCount}</p>
                  </div>
                  <div className="rounded-2xl border border-border bg-card p-4">
                    <p className="font-label text-[10px] uppercase tracking-[0.24em] text-muted-foreground">Status</p>
                    <p className="mt-2 text-2xl font-semibold text-foreground">Draft</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="space-y-4">
              {questions.map((question, index) => (
                <Card key={question.id} className="border border-border/80 py-0">
                  <CardHeader className="flex flex-row items-start justify-between gap-3 pt-5 pb-3">
                    <div className="flex items-center gap-3">
                      <div className="rounded-xl border border-primary/15 bg-primary/[0.06] p-2.5 text-primary">
                        <GripVertical className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="font-label text-[10px] uppercase tracking-[0.24em] text-muted-foreground">
                          Question {index + 1}
                        </p>
                        <CardTitle className="mt-1 text-lg capitalize">
                          {question.kind.replace("-", " ")}
                        </CardTitle>
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 border-border/80 bg-background/40"
                        onClick={() => moveQuestion(question.id, -1)}
                        disabled={index === 0}
                        aria-label="Move question up"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 border-border/80 bg-background/40"
                        onClick={() => moveQuestion(question.id, 1)}
                        disabled={index === questions.length - 1}
                        aria-label="Move question down"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 border-border/80 bg-background/40"
                        onClick={() => duplicateQuestion(question.id)}
                        aria-label="Duplicate question"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="h-8 w-8 border-border/80 bg-background/40 text-destructive hover:text-destructive"
                        onClick={() => deleteQuestion(question.id)}
                        aria-label="Delete question"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4 pb-6">
                    <div className="space-y-2">
                      <Label htmlFor={`${question.id}-title`}>Question title</Label>
                      <Input
                        id={`${question.id}-title`}
                        value={question.title}
                        onChange={(e) => updateQuestion(question.id, { title: e.target.value })}
                        className="h-10"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor={`${question.id}-description`}>Helper text</Label>
                      <Textarea
                        id={`${question.id}-description`}
                        value={question.description}
                        onChange={(e) => updateQuestion(question.id, { description: e.target.value })}
                        className="min-h-20"
                      />
                    </div>

                    {question.kind === "multiple-choice" ? (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                          <ClipboardList className="h-4 w-4 text-primary" />
                          Answer options
                        </div>
                        <div className="space-y-2">
                          {question.options?.map((option, optionIndex) => (
                            <div key={`${question.id}-option-${optionIndex}`} className="flex items-center gap-2">
                              <div className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-xs text-muted-foreground">
                                {optionIndex + 1}
                              </div>
                              <Input
                                value={option}
                                onChange={(e) => updateOption(question.id, optionIndex, e.target.value)}
                                className="h-10"
                              />
                              <Button
                                variant="outline"
                                size="icon"
                                className="h-9 w-9 border-border/80 bg-background/40 text-destructive hover:text-destructive"
                                onClick={() => removeOption(question.id, optionIndex)}
                                disabled={(question.options?.length ?? 0) <= 2}
                                aria-label="Remove option"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </Button>
                            </div>
                          ))}
                        </div>
                        <Button
                          variant="outline"
                          className="gap-2 border-border/80 bg-background/40"
                          onClick={() => addOption(question.id)}
                        >
                          <Plus className="h-4 w-4" />
                          Add option
                        </Button>
                      </div>
                    ) : null}

                    {question.kind === "scale" ? (
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                          <Smile className="h-4 w-4 text-primary" />
                          Emoji scale preview
                        </div>
                        <div className="grid gap-2 sm:grid-cols-5">
                          {MOOD_STEPS.map((step) => (
                            // Icon cards keep the scale consistent with the rest of the dashboard.
                            <div
                              key={step.value}
                              className={cn(
                                "flex flex-col items-center rounded-2xl border border-border bg-card px-3 py-3 text-center",
                                step.value === 3 ? "border-primary/30 bg-primary/[0.06]" : ""
                              )}
                            >
                              <step.icon className="h-6 w-6 text-primary" />
                              <span className="mt-2 text-xs font-medium text-foreground">{step.value}</span>
                              <span className="mt-1 text-[11px] leading-4 text-muted-foreground">{step.label}</span>
                            </div>
                          ))}
                        </div>
                        <div className="rounded-2xl border border-border bg-card p-4 text-sm text-muted-foreground">
                          This block is intended for a 1-5 satisfaction score with icon labels from unhappy to happy.
                        </div>
                      </div>
                    ) : null}

                    {question.kind === "open-text" ? (
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
                          <Type className="h-4 w-4 text-primary" />
                          Text input preview
                        </div>
                        <div className="rounded-2xl border border-border bg-card p-4">
                          <div className="space-y-2">
                            <div className="h-4 w-24 rounded-full bg-muted/70" />
                            <div className="h-24 rounded-xl border border-dashed border-border bg-background/40 p-3 text-sm text-muted-foreground">
                              {question.placeholder}
                            </div>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`${question.id}-placeholder`}>Placeholder text</Label>
                          <Input
                            id={`${question.id}-placeholder`}
                            value={question.placeholder ?? ""}
                            onChange={(e) => updateQuestion(question.id, { placeholder: e.target.value })}
                            className="h-10"
                          />
                        </div>
                      </div>
                    ) : null}

                    <div className="flex items-center justify-between rounded-2xl border border-border bg-card px-4 py-3">
                      <div>
                        <p className="text-sm font-medium text-foreground">Required question</p>
                        <p className="text-xs text-muted-foreground">Keep this on for high-value feedback blocks.</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => updateQuestion(question.id, { required: !question.required })}
                        className={cn(
                          "flex h-8 items-center rounded-full px-3 text-xs font-medium transition-colors",
                          question.required ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                        )}
                      >
                        {question.required ? "Required" : "Optional"}
                      </button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <Card className="border border-border/80 py-0">
              <CardHeader className="pt-6 pb-3">
                <p className="font-label text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Question bank</p>
                <CardTitle className="text-xl">Add blocks</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 pb-6">
                {QUESTION_LIBRARY.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.kind}
                      type="button"
                      onClick={() => addQuestion(item.kind)}
                      className="flex w-full items-start gap-3 rounded-2xl border border-border bg-card px-4 py-4 text-left transition-colors hover:border-primary/20 hover:bg-primary/[0.04]"
                    >
                      <div className="rounded-xl border border-primary/15 bg-primary/[0.06] p-2.5 text-primary">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <p className="font-medium text-foreground">{item.label}</p>
                          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
                        </div>
                        <p className="text-sm leading-6 text-muted-foreground">{item.description}</p>
                      </div>
                    </button>
                  );
                })}
              </CardContent>
            </Card>

            <Card className="border border-border/80 py-0">
              <CardHeader className="pt-6 pb-3">
                <p className="font-label text-[11px] uppercase tracking-[0.24em] text-muted-foreground">Preview</p>
                <CardTitle className="text-xl">What respondents see</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pb-6">
                <div className="rounded-2xl border border-border bg-card p-4">
                  <p className="font-heading text-lg font-medium text-foreground">{title}</p>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">{intro}</p>
                </div>

                <div className="space-y-3">
                  {questions.slice(0, 3).map((question, index) => (
                    <div key={`${question.id}-preview`} className="rounded-2xl border border-border bg-card p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            {index + 1}. {question.title}
                          </p>
                          <p className="mt-1 text-xs text-muted-foreground">{question.description}</p>
                        </div>
                        {question.required ? (
                          <Badge variant="secondary" className="rounded-full px-2 py-0 text-[10px] uppercase tracking-[0.2em]">
                            Required
                          </Badge>
                        ) : null}
                      </div>
                      <div className="mt-4">
                        {question.kind === "multiple-choice" ? (
                          <div className="space-y-2">
                            {question.options?.slice(0, 3).map((option) => (
                              <div key={option} className="rounded-lg border border-border bg-background/40 px-3 py-2 text-sm text-muted-foreground">
                                {option}
                              </div>
                            ))}
                          </div>
                        ) : null}
                        {question.kind === "scale" ? (
                          <div className="flex items-center gap-2">
                            {MOOD_STEPS.map((step) => (
                              <div key={step.value} className="flex flex-1 items-center justify-center rounded-xl border border-border bg-background/40 px-2 py-2 text-center">
                                <step.icon className="h-5 w-5 text-primary" />
                              </div>
                            ))}
                          </div>
                        ) : null}
                        {question.kind === "open-text" ? (
                          <div className="rounded-xl border border-dashed border-border bg-background/40 px-3 py-4 text-sm text-muted-foreground">
                            {question.placeholder}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl border border-primary/15 bg-primary/[0.05] p-4 text-sm text-muted-foreground">
                  You can keep adding blocks, edit them inline, and move them up or down to reorder the form.
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </div>
  );
}
