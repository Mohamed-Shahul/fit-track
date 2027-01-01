import { useEffect, useState } from "react";
import { Box, Paper, Typography } from "@mui/material";
import LetterText from "../common/letter-text";
import CheckRoundedIcon from "@mui/icons-material/CheckRounded";

// A 20 kg bar: every set adds one plate to each side.
const SETS = [
  { reps: 8, kg: 60, plate: { kg: 20, height: 132, width: 22 } },
  { reps: 6, kg: 80, plate: { kg: 10, height: 100, width: 17 } },
  { reps: 4, kg: 90, plate: { kg: 5, height: 70, width: 13 } },
];

const prefersStill = () =>
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

const Plates = ({ side, loaded }) => (
  <Box
    sx={{
      position: "absolute",
      top: 0,
      bottom: 0,
      [side]: "13%",
      display: "flex",
      alignItems: "center",
      gap: "3px",
      // The first plate sits against the collar, nearest the middle.
      flexDirection: side === "left" ? "row-reverse" : "row",
    }}
  >
    {SETS.map(({ plate }, i) => (
      <Box
        key={plate.kg}
        sx={{
          width: plate.width,
          height: plate.height,
          borderRadius: "5px",
          bgcolor: "primary.main",
          filter: `brightness(${1 - i * 0.16})`,
          opacity: i < loaded ? 1 : 0,
          transform:
            i < loaded
              ? "none"
              : `translateX(${side === "left" ? "-" : ""}56px)`,
          transition:
            "transform 520ms cubic-bezier(0.3, 1.4, 0.5, 1), opacity 180ms",
        }}
      />
    ))}
  </Box>
);

/** Plays once: each logged set loads the bar a little heavier. */
const LiftingDemo = ({ paused }) => {
  const [done, setDone] = useState(() => (prefersStill() ? SETS.length : 0));

  useEffect(() => {
    if (paused || done >= SETS.length) return undefined;
    const timer = setTimeout(() => setDone(done + 1), done ? 1100 : 700);
    return () => clearTimeout(timer);
  }, [done, paused]);

  return (
    <Paper
      role="img"
      aria-label="Example workout: bench press, 8 reps at 60 kg, 6 at 80 kg and 4 at 90 kg."
      sx={{ p: { xs: 2.5, sm: 4 }, border: 1, borderColor: "divider" }}
    >
      <Box sx={{ position: "relative", height: 140, mb: 3 }}>
        <Box
          sx={{
            position: "absolute",
            top: "calc(50% - 5px)",
            left: 0,
            right: 0,
            height: 10,
            borderRadius: 5,
            bgcolor: "#8a96a5",
          }}
        />
        <Plates side="left" loaded={done} />
        <Plates side="right" loaded={done} />
      </Box>

      <Typography variant="h2" component="p" sx={{ mb: 1 }}>
        <LetterText start={!paused}>Bench press</LetterText>
      </Typography>
      {SETS.map((set, i) => {
        const isDone = i < done;
        return (
          <Box
            key={set.kg}
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr 24px",
              alignItems: "center",
              py: 1.5,
              borderTop: i ? 1 : 0,
              borderColor: "divider",
              opacity: isDone ? 1 : 0.35,
              transition: "opacity 400ms",
            }}
          >
            <span>
              <LetterText start={!paused} delay={300 + i * 250}>
                {`Set ${i + 1}`}
              </LetterText>
            </span>
            <strong>
              <LetterText start={!paused} delay={450 + i * 250}>
                {`${set.reps} reps`}
              </LetterText>
            </strong>
            <strong>
              <LetterText start={!paused} delay={600 + i * 250}>
                {`${set.kg} kg`}
              </LetterText>
            </strong>
            <CheckRoundedIcon
              color="success"
              sx={{
                transform: isDone ? "scale(1)" : "scale(0)",
                transition: "transform 320ms cubic-bezier(0.3, 1.6, 0.5, 1)",
              }}
            />
          </Box>
        );
      })}
    </Paper>
  );
};

export default LiftingDemo;
