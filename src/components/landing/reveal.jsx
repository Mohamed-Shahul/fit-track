import { useEffect, useRef, useState } from "react";
import { Box } from "@mui/material";

/** Fades its content in the first time it scrolls into view. */
const Reveal = ({ delay = 0, children }) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(
    () => !("IntersectionObserver" in window)
  );

  useEffect(() => {
    if (isVisible) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setIsVisible(true),
      { threshold: 0.2 }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <Box
      ref={ref}
      sx={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "none" : "translateY(24px)",
        transition: `opacity 500ms ${delay}ms, transform 600ms ${delay}ms cubic-bezier(0.2, 0.8, 0.2, 1)`,
      }}
    >
      {children}
    </Box>
  );
};

export default Reveal;
