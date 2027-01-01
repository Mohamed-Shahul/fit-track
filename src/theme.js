import { alpha, createTheme } from "@mui/material/styles";

const MODES = {
  dark: {
    text: "#f2f5f8",
    textSecondary: "#a3afbd",
    line: "rgba(255, 255, 255, 0.1)",
    fieldLine: "rgba(255, 255, 255, 0.16)",
    onPrimary: "#0a0f14",
    error: "#ff6b6b",
    success: "#4cc38a",
  },
  light: {
    text: "#10231c",
    textSecondary: "#50635b",
    line: "rgba(4, 84, 60, 0.16)",
    fieldLine: "rgba(4, 84, 60, 0.3)",
    onPrimary: "#ffffff",
    error: "#c62828",
    success: "#067a58",
  },
};

/** Builds the MUI theme for one entry of THEME_COLORS. */
const createAppTheme = (color) => {
  const { mode = "dark", primary, background, surface, field } = color;
  const { text, textSecondary, line, fieldLine, onPrimary, error, success } =
    MODES[mode];

  return createTheme({
    palette: {
      mode,
      primary: { main: primary, contrastText: onPrimary },
      error: { main: error },
      success: { main: success },
      background: { default: background, paper: surface },
      text: { primary: text, secondary: textSecondary },
      divider: line,
    },
    shape: { borderRadius: 16 },
    typography: {
      fontFamily: "Poppins, system-ui, sans-serif",
      h1: {
        fontSize: "1.875rem",
        fontWeight: 600,
        lineHeight: 1.25,
      },
      h2: {
        fontSize: "1.25rem",
        fontWeight: 600,
        lineHeight: 1.3,
      },
      h3: {
        fontSize: "1.1875rem",
        fontWeight: 600,
        lineHeight: 1.3,
      },
      body2: { fontSize: "0.9375rem" },
      button: { textTransform: "none", fontWeight: 600 },
    },
    components: {
      MuiButton: {
        defaultProps: { disableElevation: true },
        styleOverrides: {
          root: {
            minHeight: 52,
            borderRadius: 12,
            fontSize: "1rem",
            transition:
              "background-color 150ms, border-color 150ms, color 150ms, transform 120ms",
            "&:active": { transform: "scale(0.97)" },
          },
          sizeSmall: { minHeight: 44, fontSize: "0.9375rem" },
        },
      },
      MuiIconButton: {
        styleOverrides: { root: { minWidth: 44, minHeight: 44 } },
      },
      MuiDialogTitle: {
        styleOverrides: {
          root: { fontSize: "1.25rem", fontWeight: 600 },
        },
      },
      MuiPaper: { styleOverrides: { root: { backgroundImage: "none" } } },
      MuiDialog: {
        styleOverrides: { paper: { border: `1px solid ${line}` } },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 12,
            backgroundColor: field,
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: fieldLine,
            },
          },
          // Stops browser autofill from painting the field white.
          input: {
            "&:-webkit-autofill": {
              WebkitBoxShadow: `0 0 0 100px ${field} inset`,
              WebkitTextFillColor: text,
            },
          },
        },
      },
      MuiToggleButton: {
        styleOverrides: {
          root: {
            minHeight: 48,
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
};

export default createAppTheme;
