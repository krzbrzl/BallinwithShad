import { ArrowUpRight, Layers, Wand2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export function MainPlayground() {
  return (
    <div className="flex w-full max-w-4xl flex-col gap-8">
      {/*
        Page hero — left-aligned with shell `px-4` (see workshop-shell main). `max-w-4xl` caps width only.
        Typography: swap `text-*` on title/description.
      */}
      <div className="space-y-4">
        <h1 className="font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          Your single-page UI workshop
        </h1>
        <p className="max-w-2xl text-base text-muted-foreground leading-relaxed">
          This screen is composed entirely from ShadCN primitives. Treat it as a sandbox: duplicate a card, remix spacing,
          or change tokens in <code className="rounded bg-muted px-1.5 py-0.5 text-sm">globals.css</code> to see the system
          react.
        </p>
      </div>

      <div className="grid items-stretch gap-6 md:grid-cols-2">
        {/*
          CARD LAYOUT — `grid` columns control density; tweak `gap-*` for breathing room.
          Card internals: tune `CardHeader` padding via `className="p-*"` overrides on the compound parts.
        */}
        <Card className="flex h-full flex-col border-dashed shadow-none">
          <CardHeader className="space-y-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Layers className="size-5 text-primary" aria-hidden />
              Compose with primitives
            </CardTitle>
            <CardDescription>Cards, badges, buttons, and separators inherit the shared token palette.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 space-y-4">
            <div className="flex flex-wrap gap-2">
              <Button size="sm">Primary</Button>
              <Button size="sm" variant="secondary">
                Secondary
              </Button>
              <Button size="sm" variant="outline">
                Outline
              </Button>
              <Button size="sm" variant="ghost">
                Ghost
              </Button>
            </div>
            <p className="text-sm text-muted-foreground">
              Button variants live in{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 text-xs">src/components/ui/button.tsx</code> — adjust{" "}
              <code className="rounded bg-muted px-1.5 py-0.5 text-xs">buttonVariants</code> for sizing, shadows, or motion.
            </p>
          </CardContent>
          <CardFooter className="justify-between">
            <span className="text-xs uppercase tracking-wide text-muted-foreground">Exercise</span>
            <Button variant="link" className="gap-1 px-0" type="button">
              Open prompts
              <ArrowUpRight className="size-4" aria-hidden />
            </Button>
          </CardFooter>
        </Card>

        <Card className="flex h-full flex-col">
          <CardHeader className="space-y-3">
            <CardTitle className="flex items-center gap-2 text-lg">
              <Wand2 className="size-5 text-primary" aria-hidden />
              Style entry points
            </CardTitle>
            <CardDescription>Three reliable places to intervene without breaking the kit.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 space-y-3 text-sm text-muted-foreground">
            <p>
              <strong className="text-foreground">Global tokens:</strong> <code className="text-xs">src/app/globals.css</code>
            </p>
            <p>
              <strong className="text-foreground">Utilities & theme keys:</strong>{" "}
              <code className="text-xs">tailwind.config.ts</code>
            </p>
            <p>
              <strong className="text-foreground">Component recipes:</strong>{" "}
              <code className="text-xs">src/components/ui/*.tsx</code>
            </p>
          </CardContent>
          <CardFooter>
            <Button className="w-full" type="button">
              Duplicate this card
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
