"use client";

import { useEffect, useState } from "react";

/*
  Owns its own state on purpose.

  This used to live as a hook inside HomeClient, which means every keystroke
  re-rendered the whole page: nav, hero, about, experience, project cards,
  contact, footer. On a 4x-throttled phone that turned a decorative animation
  into seconds of main-thread work and pushed LCP out by several seconds.

  Keeping the state in a leaf component means a keystroke re-renders one <span>.

  The first word is also rendered on the server, so the headline is complete in
  the initial HTML. The animation starts from there instead of growing from an
  empty string, which used to make the hero the largest contentful paint
  element twice.
*/

export function Typewriter({ words }: { words: string[] }) {
  const [displayed, setDisplayed] = useState(words[0]);
  const [wordIndex, setWordIndex] = useState(0);
  const [phrase, setPhrase] = useState<"hold" | "delete" | "wait" | "type">("hold");
  const [charCount, setCharCount] = useState(words[0].length);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const word = words[wordIndex];
    let timer: ReturnType<typeof setTimeout>;

    if (phrase === "hold") {
      timer = setTimeout(() => setPhrase("delete"), 2600);
    } else if (phrase === "delete") {
      if (charCount === 0) {
        timer = setTimeout(() => {
          setWordIndex((index) => (index + 1) % words.length);
          setPhrase("wait");
        }, 350);
      } else {
        timer = setTimeout(() => {
          setCharCount((count) => count - 1);
          setDisplayed(word.slice(0, charCount - 1));
        }, 28);
      }
    } else if (phrase === "wait") {
      timer = setTimeout(() => {
        setPhrase("type");
        setCharCount(0);
        setDisplayed("");
      }, 250);
    } else {
      if (charCount >= word.length) {
        // Scheduled rather than called inline: setting state directly in an
        // effect body causes the cascading renders this component exists to avoid.
        timer = setTimeout(() => setPhrase("hold"), 0);
      } else {
        timer = setTimeout(() => {
          setCharCount((count) => count + 1);
          setDisplayed(word.slice(0, charCount + 1));
        }, 55 + Math.random() * 40);
      }
    }

    return () => clearTimeout(timer);
  }, [phrase, charCount, wordIndex, words]);

  return (
    <span aria-hidden="true">
      {displayed}
      <span className="cursor" />
    </span>
  );
}
