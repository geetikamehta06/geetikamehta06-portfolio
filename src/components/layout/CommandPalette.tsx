"use client";

import { navLinks } from "@/content/nav";
import { projects } from "@/content/projects";
import { quickAskItems } from "@/content/quickAsk";
import { skillGroups } from "@/content/skills";
import { cn } from "@/lib/utils";
import type { QuickAskItem } from "@/types";
import { CornerDownLeft, Search } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

interface CommandPaletteProps {
  onClose: () => void;
}

interface Result {
  id: string;
  group: string;
  label: string;
  meta?: string;
  href?: string;
  ask?: QuickAskItem;
}

function buildResults(query: string): Result[] {
  const q = query.trim().toLowerCase();

  const navResults: Result[] = navLinks.map((link) => ({
    id: `nav-${link.href}`,
    group: "Navigate",
    label: link.label,
    meta: link.href,
    href: link.href,
  }));

  const askResults: Result[] = quickAskItems.map((item, i) => ({
    id: `ask-${i}`,
    group: "Ask",
    label: item.question,
    ask: item,
  }));

  const projectResults: Result[] = projects.map((project) => ({
    id: `project-${project.id}`,
    group: "Projects",
    label: project.title,
    meta: project.repoName,
    href: "#work",
  }));

  const skillResults: Result[] = skillGroups.flatMap((group) =>
    group.items.map((item) => ({
      id: `skill-${group.title}-${item}`,
      group: "Skills",
      label: item,
      meta: group.title,
      href: "#skills",
    })),
  );

  const all = [...askResults, ...navResults, ...projectResults, ...skillResults];

  if (!q) {
    return [...askResults, ...navResults];
  }

  return all.filter((result) => {
    const haystack = [
      result.label,
      result.meta ?? "",
      result.ask?.answer ?? "",
      ...(result.ask?.keywords ?? []),
    ]
      .join(" ")
      .toLowerCase();
    return q.split(/\s+/).every((word) => haystack.includes(word));
  });
}

export function CommandPalette({ onClose }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [answered, setAnswered] = useState<QuickAskItem | null>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const results = useMemo(() => buildResults(query), [query]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => inputRef.current?.focus());

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab" || !dialogRef.current) return;

      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'input, a[href], button:not([disabled])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
      cancelAnimationFrame(raf);
    };
  }, [onClose]);

  useEffect(() => {
    if (activeIndex >= results.length) return;
    const node = listRef.current?.querySelector<HTMLElement>(
      `[data-index="${activeIndex}"]`,
    );
    node?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, results]);

  const activate = (result: Result) => {
    if (result.ask) {
      setAnswered(result.ask);
      return;
    }
    if (result.href) {
      const id = result.href.replace("#", "");
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", result.href);
      }
    }
    onClose();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const result = results[activeIndex];
      if (result) activate(result);
    }
  };

  const groups = results.reduce<Record<string, Result[]>>((acc, result) => {
    (acc[result.group] ??= []).push(result);
    return acc;
  }, {});

  let renderIndex = -1;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center px-4 pt-[12vh]"
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
      />

      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-2xl shadow-black/40"
      >
        {answered ? (
          <div className="p-5">
            <div className="flex items-center gap-2 border-b border-border pb-4">
              <Search size={15} aria-hidden="true" className="text-accent" />
              <p className="text-sm font-medium">{answered.question}</p>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              {answered.answer}
            </p>
            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  const id = answered.href.replace("#", "");
                  document.getElementById(id)?.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                  });
                  history.replaceState(null, "", answered.href);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-medium text-background transition-all duration-200 hover:brightness-110"
              >
                {answered.linkLabel}
                <CornerDownLeft size={13} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setAnswered(null)}
                className="rounded-full px-4 py-2 text-sm text-muted transition-colors duration-200 hover:text-foreground"
              >
                Back
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-3 border-b border-border px-4">
              <Search
                size={16}
                aria-hidden="true"
                className="shrink-0 text-muted"
              />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                onKeyDown={onKeyDown}
                placeholder="Search or ask a question…"
                aria-label="Search or ask a question"
                aria-controls="palette-results"
                aria-activedescendant={
                  results[activeIndex] ? `result-${results[activeIndex].id}` : undefined
                }
                role="combobox"
                aria-expanded="true"
                aria-autocomplete="list"
                className="h-12 w-full bg-transparent text-sm text-foreground outline-none placeholder:text-muted"
              />
              <kbd className="hidden shrink-0 rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted sm:block">
                esc
              </kbd>
            </div>

            <div
              ref={listRef}
              id="palette-results"
              role="listbox"
              aria-label="Results"
              className="max-h-[50vh] overflow-y-auto p-2"
            >
              {results.length === 0 ? (
                <p className="px-3 py-8 text-center text-sm text-muted">
                  No matches — try “projects”, “skills”, or “contact”.
                </p>
              ) : (
                Object.entries(groups).map(([group, groupResults]) => (
                  <div key={group} className="mb-1 last:mb-0">
                    <p className="px-3 pt-3 pb-1.5 font-mono text-[10px] tracking-widest text-muted uppercase">
                      {group}
                    </p>
                    <ul>
                      {groupResults.map((result) => {
                        renderIndex += 1;
                        const index = renderIndex;
                        const isActive = index === activeIndex;
                        return (
                          <li key={result.id}>
                            <button
                              type="button"
                              id={`result-${result.id}`}
                              data-index={index}
                              role="option"
                              aria-selected={isActive}
                              onMouseEnter={() => setActiveIndex(index)}
                              onClick={() => activate(result)}
                              className={cn(
                                "flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors duration-150",
                                isActive
                                  ? "bg-accent-dim text-foreground"
                                  : "text-muted hover:text-foreground",
                              )}
                            >
                              <span className="truncate">{result.label}</span>
                              {result.meta ? (
                                <span className="shrink-0 font-mono text-[10px] text-muted">
                                  {result.meta}
                                </span>
                              ) : null}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))
              )}
            </div>

            <div className="flex items-center justify-between border-t border-border px-4 py-2.5 font-mono text-[10px] text-muted">
              <span>↑↓ navigate · ↵ select</span>
              <span>sourced from site content</span>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
