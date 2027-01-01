import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Radio,
  RadioGroup,
} from "@mui/material";
import { useThemeColor } from "../context/theme-color-provider";
import { THEME_COLORS } from "../../theme-colors";

const ThemeDialog = ({ open, onClose }) => {
  const { color, setColor } = useThemeColor();

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="xs">
      <DialogTitle id="theme-title">Theme color</DialogTitle>
      <DialogContent>
        <RadioGroup
          aria-labelledby="theme-title"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        >
          {Object.entries(THEME_COLORS).map(([key, { label, primary, background }]) => (
            <FormControlLabel
              key={key}
              value={key}
              control={<Radio />}
              labelPlacement="start"
              label={
                <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                  <Box
                    sx={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      border: 1,
                      borderColor: "divider",
                      background: `linear-gradient(135deg, ${primary} 50%, ${background} 50%)`,
                    }}
                  />
                  {label}
                </Box>
              }
              sx={{ mx: 0, minHeight: 56, justifyContent: "space-between" }}
            />
          ))}
        </RadioGroup>
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onClose}>Done</Button>
      </DialogActions>
    </Dialog>
  );
};

export default ThemeDialog;
