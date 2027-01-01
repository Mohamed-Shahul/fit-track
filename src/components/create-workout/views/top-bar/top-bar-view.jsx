import { Box, Button, IconButton, Typography } from "@mui/material";
import ArrowBackRoundedIcon from "@mui/icons-material/ArrowBackRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import PageHeader from "../../../common/page-header";

const TopBarView = ({ viewModel }) => {
  const {
    navigate,
    isLoading,
    isLoadingDelete,
    handleSaveWorkout,
    selectedSplit,
    radioButtonValue,
    setIsDelete,
  } = viewModel;
  const isDisabled = !selectedSplit || isLoading || isLoadingDelete;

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
        Splits
      </Typography>
      <Box sx={{ flexGrow: 1 }} />
      {radioButtonValue === "edit" ? (
        <IconButton
          color="error"
          aria-label="Delete split"
          loading={isLoadingDelete}
          disabled={isDisabled}
          onClick={() =>
            setIsDelete({ state: true, title: selectedSplit, path: "split" })
          }
        >
          <DeleteOutlineRoundedIcon />
        </IconButton>
      ) : null}
      <Button
        variant="contained"
        size="small"
        loading={isLoading}
        disabled={isDisabled}
        onClick={handleSaveWorkout}
      >
        Save split
      </Button>
    </PageHeader>
  );
};

export default TopBarView;
