"use client";

import { useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle2 } from "lucide-react";

const SCORE_LABELS: Record<number, { label: string; color: string }> = {
  1: { label: "Very dissatisfied", color: "text-red-400" },
  2: { label: "Dissatisfied", color: "text-orange-400" },
  3: { label: "Neutral", color: "text-yellow-400" },
  4: { label: "Satisfied", color: "text-emerald-400" },
  5: { label: "Very satisfied", color: "text-emerald-500" },
};

const ISSUE_OPTIONS = [
  { value: "checkout", label: "Checkout / waiting time" },
  { value: "staff", label: "Staff behaviour" },
  { value: "stock", label: "Stock availability" },
  { value: "ambiance", label: "Store ambiance" },
  { value: "other", label: "Something else" },
];

const STORE_NAME = "Zara — La Marsa";

export default function SurveyPage() {
  const [score, setScore] = useState<number | null>(null);
  const [issue, setIssue] = useState<string | null>(null);
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: React.SyntheticEvent) {
    e.preventDefault();
    // TODO: POST to /surveys/{token}/responses
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center px-6 bg-background text-foreground">
        <div className="text-center space-y-4 max-w-xs">
          <CheckCircle2 className="w-14 h-14 text-primary mx-auto" />
          <h1 className="text-xl font-semibold">Thank you!</h1>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Your feedback helps us make{" "}
            <span className="font-medium text-foreground">{STORE_NAME}</span> better
            for every customer.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-dvh flex flex-col bg-background text-foreground">
      {/* Header */}
      <header className="px-6 py-4 border-b border-border flex items-center">
        <Image
          src="/assets/indigo_logo_light.png"
          alt="Indigo Company"
          width={88}
          height={25}
          style={{ width: "auto", height: "auto" }}
          priority
        />
      </header>

      <main className="flex-1 px-6 py-8 max-w-md mx-auto w-full">
        {/* Store + intro */}
        <div className="mb-8 space-y-1">
          <p className="font-label text-xs uppercase tracking-widest text-muted-foreground font-medium">
            {STORE_NAME}
          </p>
          <h1 className="text-2xl font-semibold leading-tight">
            How was your visit today?
          </h1>
          <p className="text-muted-foreground text-sm">
            30 seconds. Your opinion shapes our stores.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Q1: Satisfaction score */}
          <div className="space-y-3">
            <Label className="text-base font-medium">Overall satisfaction</Label>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setScore(n)}
                  className={`flex-1 h-14 rounded-xl border-2 text-base font-bold transition-all ${
                    score === n
                      ? "bg-primary text-primary-foreground border-primary scale-105 shadow-md"
                      : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
            {score && (
              <p className={`text-sm font-medium ${SCORE_LABELS[score].color}`}>
                {SCORE_LABELS[score].label}
              </p>
            )}
            <div className="flex justify-between text-xs text-muted-foreground px-0.5">
              <span>Worst</span>
              <span>Best</span>
            </div>
          </div>

          {/* Q2: Main issue */}
          <div className="space-y-3">
            <Label className="text-base font-medium">
              What could have been better?
            </Label>
            <div className="space-y-2">
              {ISSUE_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setIssue(opt.value)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border-2 text-sm font-medium transition-all ${
                    issue === opt.value
                      ? "border-primary bg-primary/5 text-foreground"
                      : "border-border text-muted-foreground hover:border-primary/30 hover:text-foreground"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Q3: Open comment */}
          <div className="space-y-2">
            <Label htmlFor="comment" className="text-base font-medium">
              Anything else?{" "}
              <span className="text-muted-foreground text-sm font-normal">
                (optional)
              </span>
            </Label>
            <Textarea
              id="comment"
              placeholder="Tell us more about your experience..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              rows={3}
              className="resize-none text-sm"
            />
          </div>

          <Button
            type="submit"
            className="w-full h-12 text-base font-semibold"
            disabled={!score || !issue}
          >
            Submit feedback
          </Button>
        </form>
      </main>
    </div>
  );
}
