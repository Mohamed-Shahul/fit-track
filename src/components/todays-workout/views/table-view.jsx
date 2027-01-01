import { useState } from "react";
import {
  Box,
  Button,
  OutlinedInput,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import EditRoundedIcon from "@mui/icons-material/EditRounded";
import PlayCircleOutlineRoundedIcon from "@mui/icons-material/PlayCircleOutlineRounded";
import LinksDialog from "../../common/links-dialog";
import { getLinks } from "../../../utilis/links";
import { SET_COUNT } from "../../../utilis/workout";

const gridRow = {
  display: "grid",
  gridTemplateColumns: "48px 1fr 1fr",
  gap: 1.5,
  alignItems: "center",
};

const NumberInput = ({ label, value, onChange, onBlur }) => (
  <OutlinedInput
    fullWidth
    value={value ?? 0}
    onChange={(e) => onChange(e.target.value)}
    onBlur={onBlur}
    onFocus={(e) => e.target.select()}
    inputProps={{
      "aria-label": label,
      inputMode: "decimal",
      autoComplete: "off",
      style: { textAlign: "center", fontWeight: 600, fontSize: 18 },
    }}
  />
);

const SaveStatus = ({ status, onRetry }) => {
  if (status === "error") {
    return (
      <Button size="small" color="error" onClick={onRetry}>
        Not saved. Retry
      </Button>
    );
  }
  const text = {
    saving: navigator.onLine ? "Saving…" : "Offline. Keep this page open",
    saved: "Saved",
  };
  return (
    <Typography variant="body2" color="text.secondary" role="status">
      {text[status]}
    </Typography>
  );
};

const VideoLinks = ({ exercise, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const links = getLinks(exercise);

  return (
    <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1, mb: 2 }}>
      {links.map(({ url, site }, i) => (
        <Button
          key={i}
          size="small"
          variant="outlined"
          component="a"
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          startIcon={<PlayCircleOutlineRoundedIcon />}
        >
          {links.length > 1 ? `${i + 1}. ${site}` : site}
        </Button>
      ))}
      <Button
        size="small"
        startIcon={links.length ? <EditRoundedIcon /> : <AddRoundedIcon />}
        onClick={() => setIsOpen(true)}
      >
        {links.length ? "Edit links" : "Add video link"}
      </Button>
      {isOpen ? (
        <LinksDialog
          exercise={exercise}
          onClose={() => setIsOpen(false)}
          onSave={onChange}
        />
      ) : null}
    </Box>
  );
};

const TableView = ({ viewModel }) => {
  const {
    exercise,
    repsOnChange,
    weightsOnChange,
    notesOnChange,
    linksOnChange,
    handleUpdate,
    saveStatus,
  } = viewModel;

  const sets = Array.from({ length: SET_COUNT }, (_, i) => i + 1);

  return (
    <Paper sx={{ p: { xs: 2, sm: 3 }, border: 1, borderColor: "divider" }}>
      <Box
        sx={{
          minHeight: 36,
          mb: 1.5,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 2,
        }}
      >
        <Typography variant="h2" sx={{ overflowWrap: "anywhere" }}>
          {exercise.name || "Unnamed exercise"}
        </Typography>
        <Box sx={{ flexShrink: 0 }}>
          <SaveStatus status={saveStatus} onRetry={handleUpdate} />
        </Box>
      </Box>

      <VideoLinks exercise={exercise} onChange={linksOnChange} />

      <Box
        aria-hidden
        sx={{
          ...gridRow,
          mb: 1,
          fontSize: 14,
          color: "text.secondary",
          textAlign: "center",
        }}
      >
        <span>Set</span>
        <span>Reps</span>
        <span>Kg</span>
      </Box>

      {sets.map((set) => (
        <Box key={set} sx={{ ...gridRow, mb: 1.25 }}>
          <Typography align="center" sx={{ fontWeight: 600 }}>
            {set}
          </Typography>
          <NumberInput
            label={`Set ${set} reps`}
            value={exercise.reps?.[`set${set}Reps`]}
            onChange={(value) => repsOnChange(set, value)}
            onBlur={handleUpdate}
          />
          <NumberInput
            label={`Set ${set} weight in kg`}
            value={exercise.weights?.[`set${set}Weights`]}
            onChange={(value) => weightsOnChange(set, value)}
            onBlur={handleUpdate}
          />
        </Box>
      ))}

      <TextField
        label="Notes"
        multiline
        minRows={3}
        fullWidth
        sx={{ mt: 1.5 }}
        value={exercise.notes || ""}
        onChange={(e) => notesOnChange(e.target.value)}
        onBlur={handleUpdate}
      />
    </Paper>
  );
};

export default TableView;
