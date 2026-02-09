"use client";

import { useEffect, useRef, useState } from "react";

/* ── Sequence data ── */

type OutputDef =
  | { type: "check"; text: string }
  | { type: "accent"; text: string }
  | { type: "stat"; label: string; value: string }
  | { type: "arrow"; text: string };

const SEQUENCE: { command: string; outputs: OutputDef[] }[] = [
  {
    command: "scan --dataset training_v3",
    outputs: [
      { type: "check", text: "12,847 samples loaded" },
      { type: "check", text: "embeddings computed" },
      { type: "check", text: "anomaly detection complete" },
    ],
  },
  {
    command: "report --summary",
    outputs: [
      { type: "accent", text: "3 poisoned samples flagged" },
      { type: "stat", label: "integrity score", value: "99.2%" },
    ],
  },
  {
    command: "export --clean",
    outputs: [{ type: "arrow", text: "clean dataset exported" }],
  },
];

/* Terminal font stack */
const TERM_FONT =
  '"SF Mono", Menlo, "JetBrains Mono", "Cascadia Code", "Fira Code", monospace';

/* ── Helpers ── */

function abortableSleep(ms: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException("Aborted", "AbortError"));
      return;
    }
    const id = setTimeout(resolve, ms);
    signal.addEventListener(
      "abort",
      () => {
        clearTimeout(id);
        reject(new DOMException("Aborted", "AbortError"));
      },
      { once: true },
    );
  });
}

/* ── Types ── */

interface DisplayLine {
  id: number;
  type: "command" | "output";
  commandText?: string;
  outputDef?: OutputDef;
}

/* ── Main component ── */

export function AnimatedTerminal() {
  const [lines, setLines] = useState<DisplayLine[]>([]);
  const [typingCmd, setTypingCmd] = useState<string | null>(null);
  const [fading, setFading] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const idRef = useRef(0);
  const bodyRef = useRef<HTMLDivElement>(null);

  // Detect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Animation loop
  useEffect(() => {
    if (reducedMotion) return;

    const ac = new AbortController();
    const { signal } = ac;

    (async () => {
      try {
        await abortableSleep(800, signal);

        while (!signal.aborted) {
          for (let si = 0; si < SEQUENCE.length; si++) {
            const seq = SEQUENCE[si];

            // Type command char by char (variable speed)
            for (let i = 0; i <= seq.command.length; i++) {
              setTypingCmd(seq.command.slice(0, i));
              await abortableSleep(35 + Math.random() * 50, signal);
            }

            await abortableSleep(350, signal);

            // Commit typed command as a completed line
            setTypingCmd(null);
            const cmdId = ++idRef.current;
            setLines((prev) => [
              ...prev,
              { id: cmdId, type: "command", commandText: seq.command },
            ]);

            // Reveal output lines with stagger
            for (const output of seq.outputs) {
              await abortableSleep(160, signal);
              const outId = ++idRef.current;
              setLines((prev) => [
                ...prev,
                { id: outId, type: "output", outputDef: output },
              ]);
            }

            // Pause between commands
            await abortableSleep(900, signal);
          }

          // Hold, fade out, reset
          await abortableSleep(2500, signal);
          setFading(true);
          await abortableSleep(600, signal);

          setLines([]);
          setTypingCmd(null);
          setFading(false);
          idRef.current = 0;

          await abortableSleep(400, signal);
        }
      } catch {
        // AbortError on unmount — expected
      }
    })();

    return () => ac.abort();
  }, [reducedMotion]);

  // Auto-scroll to bottom as lines appear
  useEffect(() => {
    const el = bodyRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [lines, typingCmd]);

  // Reduced-motion: show all content statically
  if (reducedMotion) return <StaticTerminalBody />;

  return (
    <div
      ref={bodyRef}
      className="overflow-y-auto"
      style={{
        fontFamily: TERM_FONT,
        fontSize: 13,
        lineHeight: 1.6,
        padding: "12px 14px",
        minHeight: 240,
        opacity: fading ? 0 : 1,
        transition: "opacity 500ms ease",
      }}
    >
      {lines.map((line, i) =>
        line.type === "command" ? (
          <p
            key={line.id}
            style={{ color: "#d1d1d6", marginTop: i > 0 ? 10 : 0 }}
          >
            <span style={{ color: "#636366", marginRight: 6 }}>$</span>
            {line.commandText}
          </p>
        ) : (
          <OutputLine key={line.id} entry={line.outputDef!} />
        ),
      )}

      {/* Active typing prompt */}
      {typingCmd !== null && (
        <p
          style={{
            color: "#d1d1d6",
            marginTop: lines.length > 0 ? 10 : 0,
          }}
        >
          <span style={{ color: "#636366", marginRight: 6 }}>$</span>
          {typingCmd}
          <span className="terminal-caret" aria-hidden="true" />
        </p>
      )}

      {/* Idle prompt (before first command or after reset) */}
      {lines.length === 0 && typingCmd === null && (
        <p style={{ color: "#d1d1d6" }}>
          <span style={{ color: "#636366", marginRight: 6 }}>$</span>
          <span className="terminal-caret" aria-hidden="true" />
        </p>
      )}
    </div>
  );
}

/* ── Output line renderer ── */

function OutputLine({ entry }: { entry: OutputDef }) {
  switch (entry.type) {
    case "check":
      return (
        <p style={{ color: "#d1d1d6" }}>
          <span style={{ color: "#32d74b", marginRight: 6 }}>&#10003;</span>
          {entry.text}
        </p>
      );
    case "accent":
      return <p style={{ color: "#bf5af2" }}>{entry.text}</p>;
    case "stat":
      return (
        <p style={{ color: "#98989d" }}>
          {entry.label}{" "}
          <span style={{ color: "#32d74b" }}>{entry.value}</span>
        </p>
      );
    case "arrow":
      return (
        <p style={{ color: "#636366" }}>
          &rarr; {entry.text}
        </p>
      );
  }
}

/* ── Static fallback (prefers-reduced-motion) ── */

function StaticTerminalBody() {
  return (
    <div
      style={{
        fontFamily: TERM_FONT,
        fontSize: 13,
        lineHeight: 1.6,
        padding: "12px 14px",
      }}
    >
      <p style={{ color: "#d1d1d6" }}>
        <span style={{ color: "#636366", marginRight: 6 }}>$</span>
        scan --dataset training_v3
      </p>
      <p style={{ color: "#d1d1d6" }}>
        <span style={{ color: "#32d74b", marginRight: 6 }}>&#10003;</span>
        12,847 samples loaded
      </p>
      <p style={{ color: "#d1d1d6" }}>
        <span style={{ color: "#32d74b", marginRight: 6 }}>&#10003;</span>
        embeddings computed
      </p>
      <p style={{ color: "#d1d1d6" }}>
        <span style={{ color: "#32d74b", marginRight: 6 }}>&#10003;</span>
        anomaly detection complete
      </p>
      <p style={{ color: "#d1d1d6", marginTop: 10 }}>
        <span style={{ color: "#636366", marginRight: 6 }}>$</span>
        report --summary
      </p>
      <p style={{ color: "#bf5af2" }}>3 poisoned samples flagged</p>
      <p style={{ color: "#98989d" }}>
        integrity score <span style={{ color: "#32d74b" }}>99.2%</span>
      </p>
      <p style={{ color: "#d1d1d6", marginTop: 10 }}>
        <span style={{ color: "#636366", marginRight: 6 }}>$</span>
        export --clean
      </p>
      <p style={{ color: "#636366" }}>&rarr; clean dataset exported</p>
    </div>
  );
}
