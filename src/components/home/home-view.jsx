import {
  Box,
  Button,
  Container,
  Paper,
  Skeleton,
  Typography,
} from "@mui/material";
import { Link } from "react-router-dom";
import useHome from "./useHome";
import AppBarView from "../app-bar/app-bar-view";
import ChipRow from "../common/chip-row";
import LoadError from "../common/load-error";

const PREVIEW_COUNT = 5;

const cardStyle = { p: { xs: 3, sm: 4 }, border: 1, borderColor: "divider" };

const TodayCard = ({ viewModel }) => {
  const { isLoading, today, split, exercises, splitList, handleSplitOnChange } =
    viewModel;
  const splitCount = splitList.length;

  if (isLoading) {
    return (
      <Paper sx={cardStyle} aria-busy="true">
        <Skeleton width="40%" />
        <Skeleton width="60%" height={36} />
        <Skeleton variant="rounded" height={120} sx={{ my: 2 }} />
        <Skeleton variant="rounded" height={44} />
      </Paper>
    );
  }

  const hasPlan = exercises.length > 0;
  const extra = exercises.length - PREVIEW_COUNT;

  return (
    <Paper sx={cardStyle}>
      {splitCount > 1 ? (
        <Box sx={{ mb: 2.5 }}>
          <ChipRow
            label="Choose today's split"
            options={splitList.map((name) => ({ value: name, label: name }))}
            value={split}
            onChange={handleSplitOnChange}
          />
        </Box>
      ) : null}
      <Typography color="text.secondary">{today}</Typography>
      <Typography variant="h1" component="h2" sx={{ overflowWrap: "anywhere" }}>
        {split || "No workout planned"}
      </Typography>

      {hasPlan ? (
        <Box key={split} component="ul" sx={{ listStyle: "none", p: 0, my: 2 }}>
          {exercises.slice(0, PREVIEW_COUNT).map((exercise, i) => (
            <Box
              component="li"
              key={i}
              sx={{
                py: 1.5,
                borderBottom: 1,
                borderColor: "divider",
                animation: `slide-in 320ms ${i * 50}ms ease-out backwards`,
                overflowWrap: "anywhere",
              }}
            >
              {exercise.name || "Unnamed exercise"}
            </Box>
          ))}
          {extra > 0 ? (
            <Box component="li" sx={{ pt: 1, color: "text.secondary" }}>
              and {extra} more
            </Box>
          ) : null}
        </Box>
      ) : (
        <Typography color="text.secondary" sx={{ mt: 1, mb: 2.5 }}>
          {splitCount
            ? `No exercises on ${today} in this split.`
            : "Create a split to plan which exercises you do each day."}
        </Typography>
      )}

      <Button
        component={Link}
        to={splitCount ? "/todays-workout" : "/create-workout"}
        variant="contained"
        fullWidth
      >
        {hasPlan
          ? "Start workout"
          : splitCount
          ? "Open workouts"
          : "Create a split"}
      </Button>
    </Paper>
  );
};

const Home = () => {
  const viewModel = useHome();
  const { userName, error, retry, splitList } = viewModel;
  const splitCount = splitList.length;

  return (
    <>
      <AppBarView />
      <Container
        component="main"
        maxWidth="sm"
        sx={{
          py: { xs: 3, sm: 5 },
          display: "flex",
          flexDirection: "column",
          gap: 2.5,
        }}
      >
        <Typography variant="h1" sx={{ mb: 1, overflowWrap: "anywhere" }}>
          {userName ? `Hi, ${userName}` : "Welcome back"}
        </Typography>

        {error ? (
          <LoadError onRetry={retry} />
        ) : (
          <TodayCard viewModel={viewModel} />
        )}

        {splitCount ? (
          <Paper
            sx={{
              ...cardStyle,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 2,
            }}
          >
            <Box>
              <Typography variant="h2">Your splits</Typography>
              <Typography variant="body2" color="text.secondary">
                {splitCount} saved
              </Typography>
            </Box>
            <Button component={Link} to="/create-workout" variant="outlined">
              Create or edit
            </Button>
          </Paper>
        ) : null}
      </Container>
    </>
  );
};

export default Home;
