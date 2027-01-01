import {
  MenuItem,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
} from "@mui/material";
import DayPicker from "../../common/day-picker";

const SplitSetupPanel = ({ viewModel }) => {
  const {
    radioButtonValue,
    handleModeOnChange,
    selectedDay,
    setSelectedDay,
    splitList,
    selectedSplit,
    handleSplitNameOnChange,
    handleSplitSelectionFetch,
  } = viewModel;

  return (
    <>
      <ToggleButtonGroup
        exclusive
        fullWidth
        aria-label="Create or edit"
        value={radioButtonValue}
        onChange={(e, mode) => mode && handleModeOnChange(mode)}
        sx={{ bgcolor: "background.paper" }}
      >
        <ToggleButton value="create">Create new</ToggleButton>
        <ToggleButton value="edit" disabled={!splitList.length}>
          Edit existing
        </ToggleButton>
      </ToggleButtonGroup>

      {radioButtonValue === "create" ? (
        <TextField
          label="Split name"
          placeholder="Push pull legs"
          autoComplete="off"
          value={selectedSplit}
          onChange={(e) => handleSplitNameOnChange(e.target.value)}
        />
      ) : (
        <TextField
          select
          label="Split"
          value={selectedSplit}
          onChange={(e) => handleSplitSelectionFetch(e.target.value)}
        >
          {splitList.map((split) => (
            <MenuItem key={split} value={split}>
              {split}
            </MenuItem>
          ))}
        </TextField>
      )}

      <DayPicker value={selectedDay} onChange={setSelectedDay} />
    </>
  );
};

export default SplitSetupPanel;
