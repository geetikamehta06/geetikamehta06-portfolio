"use client";

import { promptLabExamples, promptLabStages } from "@/content/promptLab";
import { cn } from "@/lib/utils";
import { Play, RotateCcw } from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";

function subscribeReducedMotion(callback: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

const TEXT_STAGES = new Set(["raw", "refined"]);

export function PromptLab() {
  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot,
  );
  const [exampleId, setExampleId] = useState(promptLabExamples[0].id);
  const [stageIndex, setStageIndex] = useState(0);

  const example =
    promptLabExamples.find((e) => e.id === exampleId) ?? promptLabExamples[0];
  const stage = promptLabStages[stageIndex];
  const isText = TEXT_STAGES.has(stage.key);

  const target = isText
    ? stage.key === "raw"
      ? example.raw.length
      : example.refined.length
    : stage.key === "analysis"
      ? example.analysis.length
      : example.evaluation.length;

  const revealKey = `${exampleId}:${stageIndex}:${reducedMotion}`;
  const [lastRevealKey, setLastRevealKey] = useState(revealKey);
  const [revealed, setRevealed] = useState(0);

  if (lastRevealKey !== revealKey) {
    setLastRevealKey(revealKey);
    setRevealed(reducedMotion ? target : 0);
  }

  useEffect(() => {
    if (reducedMotion || revealed >= target) return;
    const chunk = isText ? Math.max(4, Math.ceil(target / 60)) : 1;
    const delay = isText ? 28 : 160;
    const timer = window.setTimeout(() => {
      setRevealed((current) => Math.min(current + chunk, target));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [reducedMotion, revealed, target, isText]);

  const streaming = revealed < target;

  const selectStage = (index: number) => setStageIndex(index);

  const restart = () => {
    setStageIndex(0);
    setRevealed(reducedMotion ? target : 0);
  };

  return (
    <div className="mt-8 rounded-xl border border-border bg-background p-5 sm:p-6 lg:col-span-2">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] tracking-widest text-accent uppercase">
            Interactive mini prompt lab
          </p>
          <p className="mt-1.5 text-sm text-muted">
            Inside AI-prompt-optimizer — step through the real pipeline stages.
          </p>
        </div>
        <button
          type="button"
          onClick={restart}
          className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 font-mono text-[11px] text-muted transition-colors duration-200 hover:border-border-strong hover:text-foreground"
        >
          <RotateCcw size={12} aria-hidden="true" />
          Restart
        </button>
      </div>

      <div
        role="tablist"
        aria-label="Prompt examples"
        className="mt-5 flex flex-wrap gap-2"
      >
        {promptLabExamples.map((item) => {
          const selected = item.id === exampleId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => {
                setExampleId(item.id);
                setStageIndex(0);
              }}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-xs transition-colors duration-200",
                selected
                  ? "bg-accent text-background"
                  : "border border-border text-muted hover:border-border-strong hover:text-foreground",
              )}
            >
              {item.tab}
            </button>
          );
        })}
      </div>

      <ol className="mt-5 flex flex-wrap items-center gap-1.5">
        {promptLabStages.map((item, index) => {
          const active = index === stageIndex;
          const complete = index < stageIndex;
          return (
            <li key={item.key} className="flex items-center gap-1.5">
              <button
                type="button"
                aria-pressed={active}
                onClick={() => selectStage(index)}
                className={cn(
                  "flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono text-[11px] transition-colors duration-200",
                  active
                    ? "bg-accent-dim text-accent"
                    : complete
                      ? "text-foreground hover:bg-surface"
                      : "text-muted hover:text-foreground",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "flex size-4 items-center justify-center rounded-full border text-[9px]",
                    active || complete
                      ? "border-accent text-accent"
                      : "border-border",
                  )}
                >
                  {index + 1}
                </span>
                {item.label}
              </button>
              {index < promptLabStages.length - 1 ? (
                <span aria-hidden="true" className="text-xs text-muted">
                  →
                </span>
              ) : null}
            </li>
          );
        })}
      </ol>

      <div
        className="mt-4 min-h-[200px] rounded-xl border border-border bg-surface p-4 sm:p-5"
        aria-live="polite"
      >
        <p className="font-mono text-[10px] tracking-widest text-muted uppercase">
          {stage.label}
          {streaming ? " · streaming" : ""}
        </p>

        {stage.key === "raw" || stage.key === "refined" ? (
          <p
            className={cn(
              "mt-3 font-mono text-xs leading-relaxed break-words sm:text-sm",
              stage.key === "refined" ? "text-foreground" : "text-muted",
            )}
          >
            {(stage.key === "raw" ? example.raw : example.refined).slice(
              0,
              revealed,
            )}
            {streaming ? (
              <span aria-hidden="true" className="text-accent">
                ▌
              </span>
            ) : null}
          </p>
        ) : null}

        {stage.key === "analysis" ? (
          <ul className="mt-3 space-y-2">
            {example.analysis.slice(0, revealed).map((line) => (
              <li
                key={line}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 size-1 shrink-0 rounded-full bg-accent"
                />
                {line}
              </li>
            ))}
            {streaming ? (
              <li aria-hidden="true" className="font-mono text-xs text-accent">
                ▌
              </li>
            ) : null}
          </ul>
        ) : null}

        {stage.key === "evaluation" ? (
          <dl className="mt-3 divide-y divide-border">
            {example.evaluation.slice(0, revealed).map((row) => (
              <div
                key={row.label}
                className="flex items-baseline justify-between gap-4 py-2"
              >
                <dt className="font-mono text-xs text-muted">{row.label}</dt>
                <dd className="font-mono text-xs text-foreground">
                  {row.value}
                </dd>
              </div>
            ))}
            {streaming ? (
              <p aria-hidden="true" className="pt-2 font-mono text-xs text-accent">
                ▌
              </p>
            ) : null}
          </dl>
        ) : null}
      </div>

      <div className="mt-4 flex items-center justify-between gap-3">
        <p className="font-mono text-[10px] text-muted">
          Pre-authored output from the real pipeline · no live API calls
        </p>
        <button
          type="button"
          disabled={stageIndex >= promptLabStages.length - 1}
          onClick={() => selectStage(Math.min(stageIndex + 1, promptLabStages.length - 1))}
          className="inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-medium text-background transition-all duration-200 hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <Play size={12} aria-hidden="true" />
          Next stage
        </button>
      </div>
    </div>
  );
}
