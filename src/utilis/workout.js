import dayjs from "dayjs";

export const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export const SET_COUNT = 4;

export const getToday = () => dayjs().format("dddd");

export const getExercises = (details, split, day) =>
  details?.[split]?.[day]?.workoutList || [];

/** The first split with exercises on `day`, otherwise the first split. */
export const pickSplitForDay = (details, day) => {
  const splits = Object.keys(details || {});
  return (
    splits.find((split) => getExercises(details, split, day).length) ||
    splits[0] ||
    ""
  );
};

const TODAY_SPLIT_KEY = "TODAY_SPLIT";
const getDate = () => dayjs().format("YYYY-MM-DD");

/** Remembers the split chosen for today. It expires when the date changes. */
export const chooseTodaySplit = (split) =>
  localStorage.setItem(
    TODAY_SPLIT_KEY,
    JSON.stringify({ date: getDate(), split })
  );

export const clearTodaySplit = () => localStorage.removeItem(TODAY_SPLIT_KEY);

/** The split chosen for today if it still exists, otherwise a suggestion. */
export const getTodaySplit = (details) => {
  const saved = JSON.parse(localStorage.getItem(TODAY_SPLIT_KEY) || "null");
  return saved?.date === getDate() && details?.[saved.split]
    ? saved.split
    : pickSplitForDay(details, getToday());
};

export const createExercise = () => {
  const exercise = { name: "", notes: "", reps: {}, weights: {} };
  for (let set = 1; set <= SET_COUNT; set += 1) {
    exercise.reps[`set${set}Reps`] = 0;
    exercise.weights[`set${set}Weights`] = 0;
  }
  return exercise;
};

/** Keeps digits and one decimal point, drops leading zeros, and treats empty as "0". */
export const cleanNumber = (input) => {
  const [whole, ...rest] = String(input ?? "")
    .replace(/,/g, ".")
    .replace(/[^\d.]/g, "")
    .split(".");
  const integer = whole.replace(/^0+(?=\d)/, "") || "0";
  return rest.length ? `${integer}.${rest.join("")}` : integer;
};
