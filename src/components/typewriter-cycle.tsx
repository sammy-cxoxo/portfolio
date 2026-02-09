"use client";

import { useState, useEffect } from "react";

interface Props {
  phrases: readonly string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  startDelay?: number;
}

export function TypewriterCycle({
  phrases,
  typingSpeed = 60,
  deletingSpeed = 30,
  pauseDuration = 2000,
  startDelay = 800,
}: Props) {
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const id = setTimeout(() => setStarted(true), startDelay);
    return () => clearTimeout(id);
  }, [startDelay, reducedMotion]);

  useEffect(() => {
    if (reducedMotion || !started) return;

    const phrase = phrases[index];

    if (!deleting) {
      if (text.length < phrase.length) {
        const id = setTimeout(
          () => setText(phrase.slice(0, text.length + 1)),
          typingSpeed
        );
        return () => clearTimeout(id);
      }
      const id = setTimeout(() => setDeleting(true), pauseDuration);
      return () => clearTimeout(id);
    }

    if (text.length > 0) {
      const id = setTimeout(
        () => setText(text.slice(0, -1)),
        deletingSpeed
      );
      return () => clearTimeout(id);
    }

    setDeleting(false);
    setIndex((i) => (i + 1) % phrases.length);
  }, [
    text,
    deleting,
    index,
    started,
    phrases,
    typingSpeed,
    deletingSpeed,
    pauseDuration,
    reducedMotion,
  ]);

  if (reducedMotion) {
    return <span className="text-muted/60">{phrases[0]}</span>;
  }

  return (
    <span
      className="typewriter-cursor text-muted/60"
      aria-label={phrases[index]}
    >
      {text}
    </span>
  );
}
