"use client";

import { Dialog } from "@base-ui/react/dialog";
import {
  ArrowUpRightIcon,
  CopyIcon,
  CornerDownLeftIcon,
  FileTextIcon,
  FolderIcon,
  HashIcon,
  MoonIcon,
  SearchIcon,
  type LucideIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import {
  useEffect,
  useId,
  useMemo,
  useState,
  useSyncExternalStore,
} from "react";

import { navigation } from "@/data/navigation";
import { profile } from "@/data/profile";
import { caseStudyProjects } from "@/data/projects";
import { socials } from "@/data/socials";
import { cn } from "@/lib/utils";

type Command = {
  id: string;
  label: string;
  group: "Pages" | "Projects" | "Actions" | "Links";
  icon: LucideIcon;
  run: () => void;
};

const subscribe = () => () => {};

function useIsMac() {
  return useSyncExternalStore(
    subscribe,
    () => /Mac|iPhone|iPad/.test(navigator.userAgent),
    () => false
  );
}

function openExternal(href: string) {
  window.open(href, "_blank", "noopener,noreferrer");
}

function matches(command: Command, query: string) {
  const haystack = `${command.label} ${command.group}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => haystack.includes(word));
}

/** Ctrl/⌘+K command palette: jump to pages and projects, copy email, switch theme. */
export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const isMac = useIsMac();
  const listId = useId();

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (!next) {
      setQuery("");
      setActive(0);
    }
  }

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const commands = useMemo<Command[]>(
    () => [
      ...navigation.map((item) => ({
        id: `page-${item.href}`,
        label: item.label,
        group: "Pages" as const,
        icon: item.href.includes("#") ? HashIcon : FileTextIcon,
        run: () => router.push(item.href),
      })),
      ...caseStudyProjects.map((project) => ({
        id: `project-${project.slug}`,
        label: project.name,
        group: "Projects" as const,
        icon: FolderIcon,
        run: () => router.push(`/projects/${project.slug}`),
      })),
      {
        id: "copy-email",
        label: "Copy email address",
        group: "Actions",
        icon: CopyIcon,
        run: () => void navigator.clipboard?.writeText(profile.email),
      },
      {
        id: "theme",
        label: `Switch to ${resolvedTheme === "dark" ? "light" : "dark"} mode`,
        group: "Actions",
        icon: MoonIcon,
        run: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
      },
      {
        id: "resume",
        label: "Open resume",
        group: "Actions",
        icon: FileTextIcon,
        run: () => openExternal(profile.resumeUrl),
      },
      ...socials
        .filter((social) => social.icon !== "email")
        .map((social) => ({
          id: `link-${social.label}`,
          label: social.label,
          group: "Links" as const,
          icon: ArrowUpRightIcon,
          run: () => openExternal(social.href),
        })),
    ],
    [router, resolvedTheme, setTheme]
  );

  const results = commands.filter((command) => matches(command, query));
  const current = Math.min(active, Math.max(results.length - 1, 0));
  const optionId = (index: number) => `${listId}-option-${index}`;

  useEffect(() => {
    document.getElementById(optionId(current))?.scrollIntoView({ block: "nearest" });
  });

  function runCommand(command: Command | undefined) {
    if (!command) return;
    handleOpenChange(false);
    command.run();
  }

  function onInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    const last = results.length - 1;
    const moves: Record<string, number> = {
      ArrowDown: current >= last ? 0 : current + 1,
      ArrowUp: current <= 0 ? last : current - 1,
      Home: 0,
      End: last,
    };

    if (event.key in moves) {
      event.preventDefault();
      setActive(moves[event.key]);
    } else if (event.key === "Enter") {
      event.preventDefault();
      runCommand(results[current]);
    }
  }

  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <Dialog.Trigger
        className="inline-flex h-8 items-center gap-2 rounded-md border border-border px-2 text-xs text-muted-foreground transition-colors hover:border-accent/50 hover:text-accent focus-visible:ring-3 focus-visible:ring-ring focus-visible:outline-none sm:px-2.5"
        aria-label="Open command palette"
      >
        <SearchIcon className="size-3.5" aria-hidden="true" />
        <kbd className="hidden font-mono sm:inline">{isMac ? "⌘K" : "Ctrl K"}</kbd>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-background/60 backdrop-blur-sm transition-opacity duration-150 data-ending-style:opacity-0 data-starting-style:opacity-0" />
        <Dialog.Popup className="fixed top-[14vh] left-1/2 z-50 w-[min(36rem,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden rounded-xl border border-accent/30 bg-popover text-popover-foreground glow-accent transition-[opacity,transform] duration-150 data-ending-style:scale-[0.98] data-ending-style:opacity-0 data-starting-style:scale-[0.98] data-starting-style:opacity-0">
          <Dialog.Title className="sr-only">Command palette</Dialog.Title>

          <div className="flex items-center gap-3 border-b border-border px-4">
            <span className="font-mono text-accent" aria-hidden="true">
              &gt;
            </span>
            <input
              autoFocus
              value={query}
              onChange={(event) => {
                setQuery(event.target.value);
                setActive(0);
              }}
              onKeyDown={onInputKeyDown}
              placeholder="Type a command or search…"
              role="combobox"
              aria-expanded="true"
              aria-controls={listId}
              aria-activedescendant={results.length ? optionId(current) : undefined}
              aria-autocomplete="list"
              className="h-12 flex-1 bg-transparent font-mono text-sm outline-none placeholder:text-muted-foreground"
            />
          </div>

          <ul id={listId} role="listbox" aria-label="Commands" className="max-h-80 overflow-y-auto p-2">
            {results.length === 0 ? (
              <li className="px-3 py-6 text-center text-sm text-muted-foreground">
                No results for “{query}”
              </li>
            ) : (
              results.map((command, index) => {
                const Icon = command.icon;
                const selected = index === current;
                const showGroup = index === 0 || results[index - 1].group !== command.group;

                return (
                  <li key={command.id} role="presentation">
                    {showGroup ? (
                      <p className="px-3 pt-2 pb-1 font-mono text-[0.6875rem] tracking-wider text-muted-foreground uppercase">
                        {command.group}
                      </p>
                    ) : null}
                    <div
                      id={optionId(index)}
                      role="option"
                      aria-selected={selected}
                      onPointerMove={() => setActive(index)}
                      onClick={() => runCommand(command)}
                      className={cn(
                        "flex cursor-pointer items-center gap-3 rounded-md px-3 py-2 text-sm",
                        selected ? "bg-accent/10 text-accent" : "text-foreground"
                      )}
                    >
                      <Icon className="size-4 shrink-0 opacity-80" aria-hidden="true" />
                      <span className="flex-1">{command.label}</span>
                      {selected ? (
                        <CornerDownLeftIcon className="size-3.5" aria-hidden="true" />
                      ) : null}
                    </div>
                  </li>
                );
              })
            )}
          </ul>

          <div className="flex items-center gap-4 border-t border-border px-4 py-2 font-mono text-[0.6875rem] text-muted-foreground">
            <span>↑↓ navigate</span>
            <span>↵ select</span>
            <span>esc close</span>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
