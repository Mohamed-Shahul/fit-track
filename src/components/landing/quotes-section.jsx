import { useEffect, useState } from "react";
import { Box, Container, IconButton, Typography } from "@mui/material";
import ChevronLeftRoundedIcon from "@mui/icons-material/ChevronLeftRounded";
import ChevronRightRoundedIcon from "@mui/icons-material/ChevronRightRounded";
import PauseRoundedIcon from "@mui/icons-material/PauseRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import LetterText from "../common/letter-text";
import Quote from "../common/quote";
import StarPattern from "../common/star-pattern";
import { QUOTES } from "../../quotes";
import Reveal from "./reveal";

const ROTATE_MS = 11000;

const QuotesSection = ({ start }) => {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(
    () => !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  );

  const move = (step) =>
    setIndex((prev) => (prev + step + QUOTES.length) % QUOTES.length);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setTimeout(
      () => setIndex((prev) => (prev + 1) % QUOTES.length),
      ROTATE_MS
    );
    return () => clearTimeout(timer);
  }, [index, isPlaying]);

  return (
    <Box
      component="section"
      aria-labelledby="intention-title"
      sx={{
        position: "relative",
        overflow: "hidden",
        minHeight: { md: "100dvh" },
        display: "grid",
        alignItems: "center",
        py: { xs: 8, md: 10 },
      }}
    >
      <StarPattern />
      <Container maxWidth="md" sx={{ position: "relative" }}>
        <Reveal>
          <Typography
            id="intention-title"
            variant="h1"
            component="h2"
            align="center"
            sx={{ textWrap: "balance" }}
          >
            <LetterText start={start}>
              Do it for Allah, then rely on Him
            </LetterText>
          </Typography>
          <Typography
            align="center"
            color="text.secondary"
            sx={{ mt: 1.5, mb: 5, mx: "auto", maxWidth: 520 }}
          >
            <LetterText start={start} delay={900}>
              Before you train, work or begin anything, make your intention for
              Allah alone.
            </LetterText>
          </Typography>

          {/* Quotes share one cell, so the height never jumps between them. */}
          <Box sx={{ display: "grid", alignItems: "center" }}>
            {QUOTES.map((quote, i) => {
              const isCurrent = i === index;
              return (
                <Box
                  key={quote.source}
                  aria-hidden={!isCurrent}
                  sx={{
                    gridArea: "1 / 1",
                    minWidth: 0,
                    opacity: isCurrent ? 1 : 0,
                    visibility: isCurrent ? "visible" : "hidden",
                    transform: isCurrent ? "none" : "translateY(12px)",
                    transition: isCurrent
                      ? "opacity 900ms 400ms, transform 900ms 400ms ease-out"
                      : "opacity 400ms, transform 0ms 400ms, visibility 0ms 400ms",
                  }}
                >
                  <Quote quote={quote} animate={isCurrent} start={start} />
                </Box>
              );
            })}
          </Box>

          <Box
            sx={{ mt: 4, display: "flex", justifyContent: "center", gap: 1 }}
          >
            <IconButton aria-label="Previous quote" onClick={() => move(-1)}>
              <ChevronLeftRoundedIcon />
            </IconButton>
            <IconButton
              aria-label={isPlaying ? "Pause quotes" : "Play quotes"}
              onClick={() => setIsPlaying((prev) => !prev)}
            >
              {isPlaying ? <PauseRoundedIcon /> : <PlayArrowRoundedIcon />}
            </IconButton>
            <IconButton aria-label="Next quote" onClick={() => move(1)}>
              <ChevronRightRoundedIcon />
            </IconButton>
          </Box>
        </Reveal>
      </Container>
    </Box>
  );
};

export default QuotesSection;
