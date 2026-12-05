"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

export default function AnimatedName({ text, delay = 0.5 }: { text: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [isInView, setIsInView] = useState(false);
  const words = text.split(" ");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.3, rootMargin: "-40px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="hero-name"
      style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", perspective: "800px" }}
    >
      {words.map((word, wordIndex) => {
        // Letters already rendered before this word (spaces included), so the
        // stagger delay stays continuous across words.
        const offset = words.slice(0, wordIndex).join(" ").length + (wordIndex > 0 ? 1 : 0);

        return (
          // Each word is unbreakable: a narrow screen wraps between words only.
          <span key={wordIndex} style={{ whiteSpace: "pre" }}>
            {(wordIndex < words.length - 1 ? `${word} ` : word).split("").map((letter, i) => (
              <span
                key={i}
                className={`hero-letter ${isInView ? "hero-letter--visible" : ""}`}
                style={{
                  display: "inline-block",
                  "--letter-delay": `${delay + (offset + i) * 0.04}s`,
                } as CSSProperties}
              >
                {letter}
              </span>
            ))}
          </span>
        );
      })}
    </div>
  );
}
