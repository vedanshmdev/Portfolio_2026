"use client";

import { MenuIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { Container } from "@/components/common/container";
import { CommandPalette } from "@/components/common/command-palette";
import { LocalTime } from "@/components/common/local-time";
import { ScrambleLabel } from "@/components/common/scramble-text";
import { ScrollProgress } from "@/components/common/scroll-progress";
import { ThemeToggle } from "@/components/common/theme-toggle";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

function useIsActive() {
  const pathname = usePathname();

  return (href: string) =>
    href === "/"
      ? pathname === "/"
      : !href.includes("#") &&
        (pathname === href || pathname.startsWith(`${href}/`));
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const isActive = useIsActive();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur-md supports-backdrop-filter:bg-background/75">
      <Container className="flex h-14 items-center justify-between gap-6">
        <Link
          href="/"
          className="flex items-baseline gap-2.5 rounded-sm focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none"
        >
          <span className="font-heading font-semibold tracking-tight text-foreground">
            <span className="font-mono text-accent" aria-hidden="true">
              ~/
            </span>
            {profile.name}
          </span>
          <span className="hidden font-mono text-xs text-muted-foreground lg:inline">
            Software engineer
          </span>
        </Link>

        <nav
          className="hidden h-full items-stretch gap-6 md:flex"
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                "relative flex items-center text-sm transition-colors duration-150 hover:text-foreground",
                "after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:bg-accent after:opacity-0 after:transition-opacity",
                "after:shadow-[0_0_12px_var(--accent)]",
                isActive(item.href)
                  ? "text-accent after:opacity-100"
                  : "text-muted-foreground"
              )}
            >
              <ScrambleLabel text={item.label} />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <LocalTime className="hidden font-mono text-xs text-muted-foreground lg:inline" />
          <CommandPalette />
          <ThemeToggle />
          <Button
            variant="outline"
            size="sm"
            className="hidden md:inline-flex"
            render={<Link href={profile.resumeUrl} />}
            nativeButton={false}
          >
            <ScrambleLabel text="Resume" />
          </Button>

          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  aria-label="Open navigation menu"
                />
              }
            >
              <MenuIcon aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:max-w-xs">
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav
                className="flex flex-col border-t border-border px-4"
                aria-label="Mobile navigation"
              >
                {[...navigation, { label: "Resume", href: profile.resumeUrl }].map(
                  (item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={
                        isActive(item.href) ? "page" : undefined
                      }
                      className="border-b border-border py-3.5 text-base text-muted-foreground transition-colors hover:text-foreground aria-[current=page]:text-foreground"
                    >
                      {item.label}
                    </Link>
                  )
                )}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
      <ScrollProgress />
    </header>
  );
}
