"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { ACTIVE_PROJECT, SURVEY_PROJECTS } from "@/components/layout/dashboard-sidebar";
import { Send } from "lucide-react";
import { useState } from "react";

const SUGGESTED_QUESTIONS = [
  "What's driving the longest wait times at checkout?",
  "Which customer feedback themes are most urgent?",
  "How can we improve the checkout experience?",
];

export default function MirrorAIPage() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<{ role: "user" | "assistant"; text: string }[]>([]);

  const handleAsk = (question: string) => {
    if (!question.trim()) return;
    setMessages((prev) => [
      ...prev,
      { role: "user", text: question },
      {
        role: "assistant",
        text: "I'm analyzing your survey data and customer feedback to provide insights. This is a placeholder response for the demo.",
      },
    ]);
    setInput("");
  };

  return (
    <div className="flex h-full min-h-0 flex-1 flex-col overflow-hidden">
      <DashboardHeader activeProject={ACTIVE_PROJECT} projects={SURVEY_PROJECTS} />

      <div className="flex flex-1 flex-col overflow-hidden">
        {messages.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-8 px-6 py-12">
            <div className="text-center space-y-3">
              <h2 className="text-2xl font-semibold">What would you like to know?</h2>
              <p className="text-sm text-muted-foreground max-w-md">
                Ask Mirror AI about your survey responses, customer feedback patterns, and recommended actions.
              </p>
            </div>

            <div className="w-full max-w-2xl grid gap-3">
              {SUGGESTED_QUESTIONS.map((question, index) => (
                <button
                  key={index}
                  onClick={() => handleAsk(question)}
                  className="text-left rounded-lg border border-border/60 bg-card p-4 hover:bg-background/60 transition-colors"
                >
                  <p className="text-sm font-medium text-foreground">{question}</p>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex-1 overflow-y-auto space-y-4 px-6 py-8">
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-lg rounded-lg px-4 py-3 ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-card border border-border/60 text-foreground"
                  }`}
                >
                  <p className="text-sm">{msg.text}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="border-t border-border/80 bg-background px-6 py-4 flex justify-center">
        <div className="flex gap-2 w-full max-w-md">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleAsk(input);
            }}
            placeholder="Ask a question..."
            className="h-10 flex-1 rounded-xl"
          />
          <Button
            onClick={() => handleAsk(input)}
            size="icon"
            className="h-10 w-10 rounded-xl shadow-sm"
          >
            <Send className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
