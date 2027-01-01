import { Button, Container, Paper, Skeleton, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import useTodaysWokout from "./useTodayWorkout";
import StopwatchView from "./views/stopwatch-view";
import TableView from "./views/table-view";
import SelectionsView from "./views/selections-view";
import LoadError from "../common/load-error";

const EmptyState = ({ hasSplits }) => (
  <Paper sx={{ p: 4, textAlign: "center", border: 1, borderColor: "divider" }}>
    <Typography variant="h2">
      {hasSplits ? "No exercises on this day" : "No splits yet"}
    </Typography>
    <Typography color="text.secondary" sx={{ mt: 1, mb: 2.5 }}>
      {hasSplits
        ? "Choose another day or split, or add exercises to this one."
        : "Create a split to start logging your sets."}
    </Typography>
    <Button component={Link} to="/create-workout" variant="outlined">
      {hasSplits ? "Edit splits" : "Create a split"}
    </Button>
  </Paper>
);

const TodaysWorkoutPlan = () => {
  const viewModel = useTodaysWokout();
  const { isLoading, error, retry, splitList, exercise } = viewModel;

  const content = () => {
    if (error) return <LoadError onRetry={retry} />;
    if (isLoading) {
      return (
        <>
          <Skeleton variant="rounded" height={64} />
          <Skeleton variant="rounded" height={64} />
          <Skeleton variant="rounded" height={360} />
        </>
      );
    }
    return (
      <>
        {splitList.length ? <SelectionsView viewModel={viewModel} /> : null}
        {exercise ? (
          <TableView viewModel={viewModel} />
        ) : (
          <EmptyState hasSplits={splitList.length > 0} />
        )}
      </>
    );
  };

  return (
    <>
      <StopwatchView />
      <Container
        component="main"
        maxWidth="sm"
        aria-busy={isLoading}
        sx={{ py: 2.5, display: "flex", flexDirection: "column", gap: 2 }}
      >
        {content()}
      </Container>
    </>
  );
};

export default TodaysWorkoutPlan;
