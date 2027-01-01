import { Box } from "@mui/material";
import letterI from "../../images/izorb-i.svg";
import wordmark from "../../images/izorb-wordmark.svg";

/** The iZorb logo and the app's name. `size` is the wordmark's height in px. */
const Brand = ({ size = { xs: 25, sm: 30 }, sx }) => (
  <Box
    role="img"
    aria-label="izorb FitTrack"
    // Everything inside is sized in em, so it scales with `size`.
    sx={{ display: "flex", alignItems: "baseline", fontSize: size, ...sx }}
  >
    <Box
      component="img"
      src={`${process.env.PUBLIC_URL}/icon.svg`}
      alt=""
      sx={{
        width: "1.2em",
        height: "1.2em",
        mr: "0.36em",
        alignSelf: "center",
        flexShrink: 0,
      }}
    />
    <Box
      component="img"
      src={wordmark}
      alt=""
      sx={{ height: "1em", aspectRatio: "545 / 219.5", flexShrink: 0 }}
    />
    <Box
      component="span"
      sx={{
        ml: "0.24em",
        // A step smaller than the wordmark, in the same weight and gradient.
        fontSize: "0.86em",
        whiteSpace: "nowrap",
        fontWeight: 600,
        lineHeight: 1,
        color: "transparent",
        background: "linear-gradient(#6ee8b8 11%, #037353 85%)",
        backgroundClip: "text",
        WebkitBackgroundClip: "text",
      }}
    >
      F
      {/* The wordmark's own "i", with its stem as tall as the capitals. */}
      <Box
        component="img"
        src={letterI}
        alt=""
        sx={{
          height: "0.92em",
          aspectRatio: "41 / 219.5",
          mt: "-0.1em",
          ml: "0.01em",
          mr: "0.03em",
        }}
      />
      tTrack
    </Box>
  </Box>
);

export default Brand;
