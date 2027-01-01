import ChipRow from "./chip-row";
import { DAYS } from "../../utilis/workout";

const OPTIONS = DAYS.map((day) => ({ value: day, label: day.slice(0, 3) }));

const DayPicker = (props) => (
  <ChipRow fill label="Day" options={OPTIONS} {...props} />
);

export default DayPicker;
