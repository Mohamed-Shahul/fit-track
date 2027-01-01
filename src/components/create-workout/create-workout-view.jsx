import { Alert, Container, Skeleton } from "@mui/material";
import useCreateWorkout from "./useCreateWorkout";
import ConfirmDialog from "../common/confirm-dialog";
import LoadError from "../common/load-error";
import WorkoutListView from "./views/workout-list-view";
import SplitSetupPanel from "./views/split-setup-panel";
import TopBar from "./views/top-bar/top-bar-view";

const CreateWorkoutPlan = () => {
  const viewModel = useCreateWorkout();
  const {
    loadError,
    isLoadingUser,
    retry,
    errorMsg,
    isDelete,
    setIsDelete,
    handleRemoveWorkout,
    handleDeleteSplit,
  } = viewModel;
  const isSplit = isDelete.path === "split";

  const content = () => {
    if (loadError) return <LoadError onRetry={retry} />;
    if (isLoadingUser) {
      return (
        <>
          <Skeleton variant="rounded" height={56} />
          <Skeleton variant="rounded" height={64} />
          <Skeleton variant="rounded" height={240} />
        </>
      );
    }
    return (
      <>
        {errorMsg ? <Alert severity="error">{errorMsg}</Alert> : null}
        <SplitSetupPanel viewModel={viewModel} />
        <WorkoutListView viewModel={viewModel} />
      </>
    );
  };

  return (
    <>
      <TopBar viewModel={viewModel} />
      <Container
        component="main"
        maxWidth="sm"
        aria-busy={isLoadingUser}
        sx={{ py: 2.5, display: "flex", flexDirection: "column", gap: 2.5 }}
      >
        {content()}
      </Container>

      <ConfirmDialog
        open={isDelete.state}
        title={`Delete ${isDelete.title || "this exercise"}?`}
        text={
          isSplit
            ? "This removes the split with all its exercises, weights and notes."
            : "Its weights and notes are removed when you save the split."
        }
        confirmLabel="Delete"
        color="error"
        onClose={() => setIsDelete((prev) => ({ ...prev, state: false }))}
        onConfirm={() =>
          isSplit ? handleDeleteSplit() : handleRemoveWorkout(isDelete.index)
        }
      />
    </>
  );
};

export default CreateWorkoutPlan;
