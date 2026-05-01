import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function StyleGuide() {
  return (
    <div className="min-h-screen bg-background text-foreground px-8 py-12 max-w-2xl mx-auto space-y-12">
      <div>
        <h1 className="text-3xl font-bold">
          indigo<span className="text-primary">.</span>mirror
        </h1>
        <p className="text-muted-foreground text-sm mt-1">Design system — dev reference</p>
      </div>

      <Separator />

      {/* Colors */}
      <Section title="Colors">
        <div className="grid grid-cols-4 gap-3 text-xs">
          {[
            { name: "background", cls: "bg-background border border-border" },
            { name: "card", cls: "bg-card border border-border" },
            { name: "muted", cls: "bg-muted" },
            { name: "primary", cls: "bg-primary" },
            { name: "secondary", cls: "bg-secondary" },
            { name: "destructive", cls: "bg-destructive" },
            { name: "border", cls: "bg-border" },
            { name: "foreground", cls: "bg-foreground" },
          ].map((c) => (
            <div key={c.name} className="space-y-1">
              <div className={`h-12 rounded-md ${c.cls}`} />
              <p className="text-muted-foreground">{c.name}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Typography */}
      <Section title="Typography">
        <div className="space-y-2">
          <p className="text-3xl font-bold">Heading 1 — Bold 3xl</p>
          <p className="text-2xl font-semibold">Heading 2 — Semibold 2xl</p>
          <p className="text-xl font-semibold">Heading 3 — Semibold xl</p>
          <p className="text-base">Body — Regular base</p>
          <p className="text-sm text-muted-foreground">Small muted — used for labels and meta</p>
          <p className="text-xs uppercase tracking-widest text-muted-foreground">Section label</p>
        </div>
      </Section>

      {/* Buttons */}
      <Section title="Buttons">
        <div className="flex flex-wrap gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="destructive">Destructive</Button>
          <Button size="sm">Small</Button>
          <Button disabled>Disabled</Button>
        </div>
      </Section>

      {/* Badges */}
      <Section title="Badges">
        <div className="flex flex-wrap gap-3">
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="destructive">Negative</Badge>
        </div>
      </Section>

      {/* Cards */}
      <Section title="Cards">
        <Card>
          <CardHeader>
            <CardTitle>Insight card example</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              This is the hero moment — the manager sees the top issue and recommendation here.
            </p>
          </CardContent>
        </Card>
      </Section>

      {/* Form elements */}
      <Section title="Form elements">
        <div className="space-y-3 max-w-xs">
          <div className="space-y-1">
            <Label htmlFor="demo-input">Label</Label>
            <Input id="demo-input" placeholder="Placeholder text" />
          </div>
        </div>
      </Section>
    </div>
  );
}
