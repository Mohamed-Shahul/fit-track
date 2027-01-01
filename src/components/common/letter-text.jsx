import { useEffect, useRef, useState } from "react";
import { Box } from "@mui/material";

// Keeps the whole sentence available to screen readers.
const visuallyHidden = {
  position: "absolute",
  width: 1,
  height: 1,
  overflow: "hidden",
  clipPath: "inset(50%)",
  whiteSpace: "nowrap",
};

const STEP_MS = 35;
const MAX_MS = 1800; // long text types faster, so nobody waits for it

/**
 * Text that appears letter by letter the first time it is on screen.
 * `by="word"` is for Arabic, whose letters join and must not be split.
 * Nothing plays until `start` is true; `delay` (ms) puts texts in sequence.
 */
const LetterText = ({ children, by = "letter", delay = 0, start = true }) => {
  const ref = useRef(null);
  const [isSeen, setIsSeen] = useState(
    () => !("IntersectionObserver" in window)
  );

  useEffect(() => {
    if (isSeen || !start) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsSeen(true),
      { threshold: 0.2 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [isSeen, start]);

  const parts = by === "word" ? children.match(/\S+\s*/g) : [...children];
  const step = Math.min(by === "word" ? 160 : STEP_MS, MAX_MS / parts.length);

  return (
    <Box component="span" ref={ref} sx={{ position: "relative" }}>
      <span style={visuallyHidden}>{children}</span>
      <span aria-hidden>
        {parts.map((part, i) => (
          <span
            key={i}
            className={isSeen && start ? "letter" : "letter-waiting"}
            style={{ animationDelay: `${Math.round(delay + i * step)}ms` }}
          >
            {part}
          </span>
        ))}
      </span>
    </Box>
  );
};

export default LetterText;
