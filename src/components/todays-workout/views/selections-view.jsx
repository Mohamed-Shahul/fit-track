import ChipRow from "../../common/chip-row";
import DayPicker from "../../common/day-picker";

const SelectionsView = ({ viewModel }) => {
  const {
    splitList,
    workoutList,
    selectedDay,
    selectedSplit,
    selectedIndex,
    setSelectedIndex,
    handleDayOnChange,
    handleSplitOnChange,
  } = viewModel;

  return (
    <>
      <DayPicker value={selectedDay} onChange={handleDayOnChange} />
      <ChipRow
        label="Split"
        options={splitList.map((split) => ({ value: split, label: split }))}
        value={selectedSplit}
        onChange={handleSplitOnChange}
      />
      {workoutList.length ? (
        <ChipRow
          label="Exercise"
          options={workoutList.map((row, i) => ({
            value: i,
            label: row.name || "Unnamed exercise",
          }))}
          value={selectedIndex}
          onChange={setSelectedIndex}
        />
      ) : null}
    </>
  );
};

export default SelectionsView;
