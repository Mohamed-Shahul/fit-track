import { Box } from "@mui/material";

const RINGS = [96, 74, 52, 30];

/** A slowly turning eight-pointed star, drawn behind the quotes. */
const StarPattern = () => (
  <Box
    component="svg"
    aria-hidden
    viewBox="-140 -140 280 280"
    sx={{
      position: "absolute",
      top: "50%",
      left: "50%",
      width: "min(150vw, 900px)",
      aspectRatio: "1",
      translate: "-50% -50%",
      color: "primary.main",
      opacity: 0.16,
      pointerEvents: "none",
      animation: "turn 160s linear infinite",
      "@keyframes turn": { to: { rotate: "360deg" } },
    }}
  >
    <g fill="none" stroke="currentColor" strokeWidth="0.7">
      {RINGS.map((half, i) => (
        <g key={half} transform={`rotate(${i * 22.5})`}>
          <rect x={-half} y={-half} width={half * 2} height={half * 2} />
          <rect
            x={-half}
            y={-half}
            width={half * 2}
            height={half * 2}
            transform="rotate(45)"
          />
        </g>
      ))}
    </g>
  </Box>
);

export default StarPattern;
