// To add a theme, add an entry here. `primary` must stay light enough to read on `surface`.
export const THEME_COLORS = {
  blue: {
    label: "Ocean blue",
    primary: "#3d9df3",
    background: "#0b0f14",
    surface: "#141a22",
    field: "#0e141b",
  },
  mint: {
    label: "Emerald mint",
    primary: "#3fd6a0",
    background: "#09110f",
    surface: "#121d1a",
    field: "#0c1613",
  },
  violet: {
    label: "Violet",
    primary: "#ab92fb",
    background: "#0e0c15",
    surface: "#191626",
    field: "#120f1c",
  },
  orange: {
    label: "Orange",
    primary: "#ff9f57",
    background: "#110e0b",
    surface: "#1e1915",
    field: "#15110e",
  },
  pink: {
    label: "Pink",
    primary: "#f095d2",
    background: "#120c11",
    surface: "#20161e",
    field: "#170f15",
  },
};

const STORAGE_KEY = "THEME_COLOR";

export const getSavedColor = () => {
  const saved = localStorage.getItem(STORAGE_KEY);
  return Object.keys(THEME_COLORS).includes(saved) ? saved : "blue";
};

export const saveColor = (color) => localStorage.setItem(STORAGE_KEY, color);
