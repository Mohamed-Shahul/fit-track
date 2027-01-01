import { useCallback, useEffect, useState } from "react";
import { Box, Button, Typography } from "@mui/material";
import Brand from "./brand";
import Quote from "./quote";
import StarPattern from "./star-pattern";
import { QUOTES } from "../../quotes";

const SHOW_MS = 6500;
const FADE_MS = 400;

/** The opening screen, shown on every load or refresh. The app keeps loading behind it. */
const Intro = ({ onDone }) => {
  const [quote] = useState(
    () => QUOTES[Math.floor(Math.random() * QUOTES.length)]
  );
  const [isLeaving, setIsLeaving] = useState(false);
  const leave = useCallback(() => setIsLeaving(true), []);

  useEffect(() => {
    const timer = setTimeout(leave, SHOW_MS);
    return () => clearTimeout(timer);
  }, [leave]);

  useEffect(() => {
    if (!isLeaving) return undefined;
    const timer = setTimeout(onDone, FADE_MS);
    return () => clearTimeout(timer);
  }, [isLeaving, onDone]);

  return (
    <Box
      role="dialog"
      aria-label="Make your intention"
      onClick={leave}
      sx={{
        position: "fixed",
        inset: 0,
        zIndex: "tooltip",
        overflow: "hidden auto",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "safe center",
        gap: 4,
        p: 3,
        bgcolor: "background.default",
        opacity: isLeaving ? 0 : 1,
        transition: `opacity ${FADE_MS}ms`,
      }}
    >
      <StarPattern />
      <Brand
        size={{ xs: 34, sm: 44 }}
        sx={{ position: "relative", animation: "rise 600ms backwards" }}
      />
      <Typography
        align="center"
        color="text.secondary"
        sx={{ position: "relative", animation: "rise 600ms backwards" }}
      >
        Make your intention for Allah alone
      </Typography>
      <Box
        sx={{
          position: "relative",
          maxWidth: 820,
          animation: "rise 900ms 200ms ease-out backwards",
        }}
      >
        <Quote quote={quote} />
      </Box>
      <Button autoFocus onClick={leave} sx={{ position: "relative" }}>
        Continue
      </Button>
    </Box>
  );
};

export default Intro;
