import { useContext } from "react";
import { Box, IconButton, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import PauseRoundedIcon from "@mui/icons-material/PauseRounded";
import PlayArrowRoundedIcon from "@mui/icons-material/PlayArrowRounded";
import ReplayRoundedIcon from "@mui/icons-material/ReplayRounded";
import MyContext from "../../context/my-context";
import PageHeader from "../../common/page-header";

const formatTime = (seconds) =>
  [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
    .map((part) => String(part).padStart(2, "0"))
    .join(":");

const StopwatchView = () => {
  const { handlePlayPause, handleReset, seconds, isPlay } =
    useContext(MyContext);
  const navigate = useNavigate();

  return (
    <PageHeader>
      <IconButton
        edge="start"
        aria-label="Back to home"
        onClick={() => navigate("/home")}
      >
        <ArrowBackRoundedIcon />
      </IconButton>
      <Typography component="h1" sx={{ fontWeight: 600, fontSize: 18 }}>
        Workout
      </Typography>
      <Box sx={{ flexGrow: 1 }} />
      <Typography
        role="timer"
        sx={{
          fontWeight: 600,
          fontSize: 20,
          fontVariantNumeric: "tabular-nums",
          // Poppins has no tabular digits, so reserve the width instead.
          minWidth: 92,
          color: isPlay ? "primary.main" : "text.primary",
        }}
      >
        {formatTime(seconds)}
      </Typography>
      <IconButton
        color="primary"
        aria-label={isPlay ? "Pause stopwatch" : "Start stopwatch"}
        onClick={handlePlayPause}
      >
        {isPlay ? <PauseRoundedIcon /> : <PlayArrowRoundedIcon />}
      </IconButton>
      <IconButton
        edge="end"
        aria-label="Reset stopwatch"
        disabled={!seconds && !isPlay}
        onClick={handleReset}
      >
        <ReplayRoundedIcon />
      </IconButton>
    </PageHeader>
  );
};

export default StopwatchView;
