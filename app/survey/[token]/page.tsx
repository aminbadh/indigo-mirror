"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { DEFAULT_STORE } from "@/lib/stores";
import { Angry, CheckCircle2, Frown, Meh, Smile, SmilePlus } from "lucide-react";

const SECTION_OPTIONS = ["Women", "Men", "Kids", "Accessories"];

const IMPROVEMENT_OPTIONS = [
  { value: "waiting-time", label: "Waiting time" },
  { value: "atmosphere", label: "Atmosphere" },
  { value: "collection", label: "Collection" },
  { value: "fitting-room", label: "Fitting room" },
];

const MOOD_STEPS = [
  { value: 1, label: "Very low", icon: Angry },
  { value: 2, label: "Low", icon: Frown },
  { value: 3, label: "Okay", icon: Meh },
  { value: 4, label: "Good", icon: Smile },
  { value: 5, label: "Excellent", icon: SmilePlus },
] as const;

const NAVIGATION_LABELS: Record<number, string> = {
  1: "Very difficult",
  2: "Difficult",
  3: "Okay",
  4: "Easy",
  5: "Very easy",
};

const HELPFULNESS_LABELS: Record<number, string> = {
  1: "Not helpful",
  2: "Slightly helpful",
  3: "Okay",
  4: "Helpful",
  5: "Very helpful",
};

const EXPERIENCE_LABELS: Record<number, string> = {
  1: "Very poor",
  2: "Poor",
  3: "Average",
  4: "Good",
  5: "Excellent",
};

const STORE_NAME = DEFAULT_STORE.surveyName;

export default function SurveyPage() {
  const [sections, setSections] = useState<string[]>([]);
  const [navigationEase, setNavigationEase] = useState<number | null>(null);
  const [staffHelpfulness, setStaffHelpfulness] = useState<number | null>(null);
  const [improvement, setImprovement] = useState<string | null>(null);
  const [overallExperience, setOverallExperience] = useState<number | null>(null);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault();
    // TODO: POST to /surveys/{token}/responses
    setSubmitted(true);
  }

  function toggleSection(option: string) {
    setSections((current) =>
      current.includes(option) ? current.filter((item) => item !== option) : [...current, option]
    );
  }

  const isReadyToSubmit =
    sections.length > 0 && !!navigationEase && !!staffHelpfulness && !!improvement && !!overallExperience;

  const renderMoodScale = (
    value: number | null,
    onChange: (next: number) => void,
    labels: Record<number, string>,
    lowLabel: string,
    highLabel: string
  ) => (
    <div className="space-y-3">
      <div className="grid grid-cols-5 gap-2">
        {MOOD_STEPS.map((step) => {
          const Icon = step.icon;
          const isActive = value === step.value;

          return (
            <button
              key={step.value}
              type="button"
              onClick={() => onChange(step.value)}
              className={`flex flex-col items-center rounded-2xl border px-2 py-3 text-center transition-all ${
                isActive
                  ? "scale-[1.02] border-[#1c2461] bg-[#1c2461] text-white shadow-[0_18px_32px_rgba(28,36,97,0.18)]"
                  : "border-[#d7def5] bg-[#f7f9ff] text-[#5a698a] hover:border-[#5b6bde]/40 hover:bg-white hover:text-[#1c2461]"
              }`}
            >
              <Icon className="h-6 w-6" />
              <span className={`mt-2 text-[11px] font-medium leading-4 ${isActive ? "text-white/90" : "text-[#6d7898]"}`}>
                {labels[step.value]}
              </span>
            </button>
          );
        })}
      </div>
      <div className="flex justify-between px-0.5 text-xs text-[#7a86a5]">
        <span>{lowLabel}</span>
        <span>{highLabel}</span>
      </div>
    </div>
  );

  if (submitted) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-[radial-gradient(circle_at_top,_rgba(91,107,222,0.18),_transparent_45%),linear-gradient(180deg,_#f8f9fc_0%,_#eef2ff_100%)] px-6 text-foreground">
        <div className="max-w-xs space-y-4 rounded-[28px] border border-[#d8def5] bg-white/90 px-6 py-8 text-center shadow-[0_24px_70px_rgba(28,36,97,0.14)] backdrop-blur">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#1c2461] text-white shadow-[0_14px_32px_rgba(28,36,97,0.24)]">
            <CheckCircle2 className="h-8 w-8" />
          </div>
          <h1 className="text-xl font-semibold text-[#1c2461]">Thank you!</h1>
          <p className="text-sm leading-relaxed text-[#5a698a]">
            Your feedback helps us make{" "}
            <span className="font-medium text-[#1c2461]">{STORE_NAME}</span> better
            for every customer.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[linear-gradient(180deg,_#f7f9fd_0%,_#eef2ff_100%)] text-foreground">
      {/* Header */}
      <header className="flex items-center border-b border-[#dce3f4] bg-white/92 px-6 py-4 backdrop-blur">
        <Image
          src="/assets/indigo_logo_dark.png"
          alt="Indigo Company"
          width={88}
          height={25}
          style={{ width: "auto", height: "auto" }}
          priority
        />
      </header>

      <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-6 py-8">
        {/* Store + intro */}
        <div className="relative mb-6 overflow-hidden rounded-[30px] border border-[#d7def5] bg-[linear-gradient(135deg,_#ffffff_0%,_#f2f5ff_100%)] shadow-[0_24px_70px_rgba(28,36,97,0.10)]">
          <div className="absolute right-0 top-0 h-24 w-24 rounded-full bg-[#9aa8ff]/18 blur-2xl" />
          <div className="space-y-3 px-6 py-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#cfd7fb] bg-white/90 px-3 py-1 shadow-[0_8px_24px_rgba(28,36,97,0.08)]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#1c2461]" />
              <span className="h-2.5 w-8 rounded-full bg-[linear-gradient(90deg,_#5b6bde_0%,_#9aa8ff_100%)]" />
              <span className="font-label text-[10px] uppercase tracking-[0.24em] text-[#1c2461]">
                {STORE_NAME}
              </span>
            </div>
            <h1 className="text-2xl font-semibold leading-tight text-[#1c2461]">
              How was your visit today?
            </h1>
            <p className="text-sm text-[#5a698a]">
              30 seconds. Your opinion shapes our stores.
            </p>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-8 rounded-[30px] border border-white/70 bg-white/88 px-5 py-6 shadow-[0_24px_60px_rgba(28,36,97,0.08)] backdrop-blur"
        >
          {/* Q1: Section visited */}
          <div className="space-y-3">
            <Label className="text-base font-medium text-[#1c2461]">
              Which clothing section did you visit?
            </Label>
            <p className="text-sm text-[#7a86a5]">Select all that apply.</p>
            <div className="grid grid-cols-2 gap-2">
              {SECTION_OPTIONS.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => toggleSection(option)}
                  className={`rounded-2xl border-2 px-4 py-3 text-left text-sm font-medium transition-all ${
                    sections.includes(option)
                      ? "border-[#5b6bde] bg-[linear-gradient(135deg,_rgba(91,107,222,0.12),_rgba(28,36,97,0.04))] text-[#1c2461] shadow-[0_14px_28px_rgba(91,107,222,0.12)]"
                      : "border-[#d7def5] bg-white text-[#5a698a] hover:border-[#5b6bde]/35 hover:bg-[#f6f8ff] hover:text-[#1c2461]"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          {/* Q2: Navigation */}
          <div className="space-y-3">
            <Label className="text-base font-medium text-[#1c2461]">
              How easy was it to navigate the store?
            </Label>
            {renderMoodScale(
              navigationEase,
              setNavigationEase,
              NAVIGATION_LABELS,
              "Difficult",
              "Easy"
            )}
          </div>

          {/* Q3: Staff helpfulness */}
          <div className="space-y-3">
            <Label className="text-base font-medium text-[#1c2461]">
              How helpful was the staff?
            </Label>
            {renderMoodScale(
              staffHelpfulness,
              setStaffHelpfulness,
              HELPFULNESS_LABELS,
              "Not helpful",
              "Very helpful"
            )}
          </div>

          {/* Q4: Improvement area */}
          <div className="space-y-3">
            <Label className="text-base font-medium text-[#1c2461]">
              What would you like to be improved on your next visit?
            </Label>
            <div className="space-y-2">
              {IMPROVEMENT_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setImprovement(opt.value)}
                  className={`w-full rounded-2xl border-2 px-4 py-3.5 text-left text-sm font-medium transition-all ${
                    improvement === opt.value
                      ? "border-[#5b6bde] bg-[linear-gradient(135deg,_rgba(91,107,222,0.12),_rgba(28,36,97,0.04))] text-[#1c2461] shadow-[0_14px_28px_rgba(91,107,222,0.12)]"
                      : "border-[#d7def5] bg-white text-[#5a698a] hover:border-[#5b6bde]/35 hover:bg-[#f6f8ff] hover:text-[#1c2461]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Q5: Overall experience */}
          <div className="space-y-3">
            <Label className="text-base font-medium text-[#1c2461]">
              How was the overall experience?
            </Label>
            {renderMoodScale(
              overallExperience,
              setOverallExperience,
              EXPERIENCE_LABELS,
              "Poor",
              "Excellent"
            )}
          </div>

          {/* Q6: Open comment */}
          <div className="space-y-2">
            <Label htmlFor="comment" className="text-base font-medium text-[#1c2461]">
              Anything else?{" "}
              <span className="text-sm font-normal text-[#7a86a5]">
                (optional)
              </span>
            </Label>
            <Textarea
              id="comment"
              placeholder="Tell us more about your experience..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
              className="resize-none border-[#d7def5] bg-[#f8faff] px-3 py-2.5 text-sm text-[#1c2461] placeholder:text-[#8a95b2] focus-visible:border-[#5b6bde] focus-visible:ring-[#5b6bde]/20"
            />
          </div>

          <Button
            type="submit"
            className="h-12 w-full rounded-2xl bg-[#1c2461] text-base font-semibold text-white shadow-[0_18px_36px_rgba(28,36,97,0.22)] hover:bg-[#2a367f]"
            disabled={!isReadyToSubmit}
          >
            Submit feedback
          </Button>
        </form>
      </main>
    </div>
  );
}
