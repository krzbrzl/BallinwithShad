"use client";

import type { ReactNode } from "react";
import {
  BookOpen,
  Compass,
  LayoutDashboard,
  Palette,
  Search,
  Sparkles,
} from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Components", icon: Sparkles },
  { label: "Tokens", icon: Palette },
  { label: "Guides", icon: BookOpen },
  { label: "Explore", icon: Compass },
] as const;

export function WorkshopShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh w-full">
      {/* 
        ── SIDE NAV ── Tweak shell chrome here (width, borders, spacing).
        `w-*` adjusts rail width; `border-r` / `bg-*` separate it from content.
      */}
      <aside
        className={cn(
          "flex w-[260px] shrink-0 flex-col border-r bg-card",
          /* Push content down from top optional: pt- */
          "pt-6 pb-4"
        )}
      >
        <div className="px-5">
          {/* Brand block — swap typography via `font-display` or add a logo image */}
          <p className="font-display text-lg font-semibold tracking-tight text-foreground">Ballin Workshop</p>
          <p className="mt-1 text-xs text-muted-foreground">Design systems starter</p>
        </div>
        <Separator className="my-5" />
        <ScrollArea className="flex-1 px-3">
          <nav className="flex flex-col gap-1 pb-6" aria-label="Workshop sections">
            {navItems.map(({ label, icon: Icon }) => (
              <Button
                key={label}
                type="button"
                variant={label === "Overview" ? "secondary" : "ghost"}
                className="w-full justify-start gap-2"
              >
                <Icon className="size-4 opacity-80" aria-hidden />
                {label}
              </Button>
            ))}
          </nav>
        </ScrollArea>
        <div className="mt-auto px-4">
          <Separator className="mb-4" />
          <Button variant="outline" className="w-full" type="button">
            New exercise
          </Button>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        {/* 
          ── TOP NAV ── Adjust bar height (`h-*`), shadows (`shadow-*`), sticky behavior.
          `sticky top-0 z-10` keeps it visible while scrolling the main column.
        */}
        <header
          className={cn(
            "sticky top-0 z-10 flex h-14 items-center justify-end gap-3 border-b bg-background/80 px-4 backdrop-blur-md",
            "supports-[backdrop-filter]:bg-background/70"
          )}
        >
          <div className="relative min-w-[200px] max-w-sm flex-1">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            {/* Swap `placeholder:` utilities on Input for softer/harder hint text */}
            <Input className="h-9 pl-9" placeholder="Find a component token…" type="search" />
          </div>
          
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 gap-2 rounded-full px-2">
                <Avatar className="h-8 w-8">
                  <AvatarFallback className="bg-accent text-accent-foreground text-xs font-semibold">DS</AvatarFallback>
                </Avatar>
                <span className="hidden text-sm font-medium md:inline">Designer</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-52">
              <DropdownMenuLabel>Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Preferences</DropdownMenuItem>
              <DropdownMenuItem>Shortcuts</DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem>Sign out</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </header>

        {/* ── MAIN COLUMN ── Match header: `px-4`; vertical rhythm via `py-*`. */}
        <main className="flex-1 overflow-auto p-8">{children}</main>
      </div>
    </div>
  );
}
