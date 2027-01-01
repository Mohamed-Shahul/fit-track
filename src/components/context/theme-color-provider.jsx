import {
  createContext,
  useContext,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";
import { ThemeProvider } from "@mui/material/styles";
import createAppTheme from "../../theme";
import { getSavedColor, saveColor, THEME_COLORS } from "../../theme-colors";

const ThemeColorContext = createContext();

/** Returns { color, setColor } for the chosen theme colour. */
export const useThemeColor = () => useContext(ThemeColorContext);

const ThemeColorProvider = ({ children }) => {
  const [color, setColorState] = useState(getSavedColor);
  const theme = useMemo(() => createAppTheme(THEME_COLORS[color]), [color]);

  // The page background and the phone's status bar sit outside MUI's theme.
  useLayoutEffect(() => {
    const { background, mode = "dark" } = THEME_COLORS[color];
    const root = document.documentElement;
    root.style.setProperty("--page-bg", background);
    root.style.setProperty("--page-text", theme.palette.text.primary);
    root.dataset.mode = mode;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", background);
  }, [color, theme]);

  const value = useMemo(
    () => ({
      color,
      setColor: (next) => {
        saveColor(next);
        setColorState(next);
      },
    }),
    [color]
  );

  return (
    <ThemeColorContext.Provider value={value}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ThemeColorContext.Provider>
  );
};

export default ThemeColorProvider;
