import { alpha, createTheme } from "@mui/material/styles";

const primary = "#3d9df3";
const surface = "#141a22";
const line = "rgba(255, 255, 255, 0.1)";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: primary, contrastText: "#06121f" },
    error: { main: "#ff6b6b" },
    success: { main: "#4cc38a" },
    background: { default: "#0b0f14", paper: surface },
    text: { primary: "#f2f5f8", secondary: "#a3afbd" },
    divider: line,
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: "Poppins, system-ui, sans-serif",
    h1: { fontSize: "1.75rem", fontWeight: 600, lineHeight: 1.25 },
    h2: { fontSize: "1.125rem", fontWeight: 600, lineHeight: 1.35 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { minHeight: 44, borderRadius: 10 },
        sizeSmall: { minHeight: 36 },
      },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
    MuiDialog: {
      styleOverrides: { paper: { border: `1px solid ${line}` } },
    },
    MuiOutlinedInput: {
      styleOverrides: {
        root: {
          borderRadius: 10,
          backgroundColor: "#0e141b",
          "& .MuiOutlinedInput-notchedOutline": {
            borderColor: "rgba(255, 255, 255, 0.16)",
          },
        },
        // Stops browser autofill from painting the field white.
        input: {
          "&:-webkit-autofill": {
            WebkitBoxShadow: "0 0 0 100px #0e141b inset",
            WebkitTextFillColor: "#f2f5f8",
          },
        },
      },
    },
    MuiToggleButton: {
      styleOverrides: {
        root: {
          minHeight: 36,
          padding: "0 14px",
          "&.Mui-selected, &.Mui-selected:hover": {
            color: primary,
            backgroundColor: alpha(primary, 0.16),
          },
        },
      },
    },
  },
});

export default theme;
