import { useState } from "react";
import {
  Box,
  Button,
  IconButton,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import ArrowDownwardRoundedIcon from "@mui/icons-material/ArrowDownwardRounded";
import ArrowUpwardRoundedIcon from "@mui/icons-material/ArrowUpwardRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import DragIndicatorRoundedIcon from "@mui/icons-material/DragIndicatorRounded";
import PlayCircleOutlineRoundedIcon from "@mui/icons-material/PlayCircleOutlineRounded";
import LinksDialog from "../../common/links-dialog";
import { getLinks } from "../../../utilis/links";

const linkLabel = (count) => {
  if (!count) return "Add video link";
  return count === 1 ? "1 video link" : `${count} video links`;
};

const WorkoutListView = ({ viewModel }) => {
  const {
    workoutList,
    selectedDay,
    selectedSplit,
    radioButtonValue,
    setIsDelete,
    setDraggedIndex,
    handleDrop,
    handleAddWorkout,
    handleRemoveWorkout,
    handleWorkoutOnChange,
    handleMoveWorkout,
    handleLinksOnChange,
  } = viewModel;
  const [focusNew, setFocusNew] = useState(false);
  const [linksIndex, setLinksIndex] = useState(null);

  const handleDelete = (row, index) => {
    if (radioButtonValue === "create") {
      handleRemoveWorkout(index);
    } else {
      setIsDelete({ state: true, index, title: row.name });
    }
  };

  return (
    <Paper sx={{ p: { xs: 2.5, sm: 4 }, border: 1, borderColor: "divider" }}>
      <Typography variant="h2">{selectedDay}</Typography>

      {workoutList.length ? (
        <Box component="ol" sx={{ listStyle: "none", p: 0, my: 2 }}>
          {workoutList.map((row, i) => (
            <Box
              component="li"
              key={i}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                handleDrop(i);
              }}
              sx={{ mb: 2 }}
            >
              <Box sx={{ display: "flex", alignItems: "center" }}>
                {/* Touch screens have no native drag, so they get arrows. */}
                <Box
                  draggable
                  onDragStart={() => setDraggedIndex(i)}
                  onDragEnd={() => setDraggedIndex(null)}
                  title="Drag to reorder"
                  sx={{
                    display: "none",
                    mr: 1,
                    color: "text.secondary",
                    cursor: "grab",
                    "@media (hover: hover)": { display: "flex" },
                  }}
                >
                  <DragIndicatorRoundedIcon fontSize="small" />
                </Box>
                <TextField
                  size="small"
                  fullWidth
                  autoComplete="off"
                  placeholder="Exercise name"
                  autoFocus={focusNew && i === workoutList.length - 1}
                  slotProps={{ htmlInput: { "aria-label": `Exercise ${i + 1}` } }}
                  value={row.name}
                  onChange={(e) => handleWorkoutOnChange(e, i)}
                />
                <IconButton
                  aria-label={`Move exercise ${i + 1} up`}
                  disabled={i === 0}
                  onClick={() => handleMoveWorkout(i, i - 1)}
                  sx={{ "@media (hover: hover)": { display: "none" } }}
                >
                  <ArrowUpwardRoundedIcon fontSize="small" />
                </IconButton>
                <IconButton
                  aria-label={`Move exercise ${i + 1} down`}
                  disabled={i === workoutList.length - 1}
                  onClick={() => handleMoveWorkout(i, i + 1)}
                  sx={{ "@media (hover: hover)": { display: "none" } }}
                >
                  <ArrowDownwardRoundedIcon fontSize="small" />
                </IconButton>
                <IconButton
                  color="error"
                  edge="end"
                  aria-label={`Delete exercise ${i + 1}`}
                  onClick={() => handleDelete(row, i)}
                >
                  <DeleteOutlineRoundedIcon fontSize="small" />
                </IconButton>
              </Box>
              <Button
                size="small"
                startIcon={<PlayCircleOutlineRoundedIcon />}
                aria-label={`${linkLabel(getLinks(row).length)}, exercise ${
                  i + 1
                }`}
                onClick={() => setLinksIndex(i)}
                sx={{ "@media (hover: hover)": { ml: 3 } }}
              >
                {linkLabel(getLinks(row).length)}
              </Button>
            </Box>
          ))}
        </Box>
      ) : (
        <Typography color="text.secondary" sx={{ mt: 1, mb: 2.5 }}>
          {selectedSplit
            ? "No exercises yet. Leave it empty for a rest day."
            : radioButtonValue === "create"
            ? "Name your split to start adding exercises."
            : "Choose a split to see its exercises."}
        </Typography>
      )}

      <Button
        variant="outlined"
        fullWidth
        startIcon={<AddRoundedIcon />}
        disabled={!selectedSplit}
        onClick={() => {
          setFocusNew(true);
          handleAddWorkout();
        }}
      >
        Add exercise
      </Button>

      {workoutList[linksIndex] ? (
        <LinksDialog
          exercise={workoutList[linksIndex]}
          onClose={() => setLinksIndex(null)}
          onSave={(links) => handleLinksOnChange(linksIndex, links)}
        />
      ) : null}
    </Paper>
  );
};

export default WorkoutListView;
