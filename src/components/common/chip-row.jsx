import { useEffect, useRef } from "react";
import { Box, ButtonBase, Typography } from "@mui/material";

/**
 * A labelled single choice. `options` is [{ value, label }].
 * Scrolls sideways by default; `fill` shares the width equally instead.
 */
const ChipRow = ({ label, options, value, onChange, fill = false }) => {
  const rowRef = useRef(null);

  useEffect(() => {
    const row = rowRef.current;
    const chip = row?.querySelector('[aria-pressed="true"]');
    if (!chip) return;
    // Scrolls only this row; scrollIntoView would also move the page.
    row.scrollTo({
      left: chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [value, options.length]);

  return (
    <Box role="group" aria-label={label} sx={{ minWidth: 0 }}>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
        {label}
      </Typography>
      <Box
        ref={rowRef}
        sx={{
          position: "relative",
          display: "flex",
          gap: fill ? 0.75 : 1,
          overflowX: "auto",
          p: "3px",
          m: "-3px",
          scrollbarWidth: "none",
          "&::-webkit-scrollbar": { display: "none" },
        }}
      >
        {options.map((option) => {
          const selected = option.value === value;
          return (
            <ButtonBase
              key={option.value}
              aria-pressed={selected}
              onClick={() => onChange(option.value)}
              sx={{
                ...(fill
                  ? { flex: "1 1 0", minWidth: 0 }
                  : { flexShrink: 0, maxWidth: 240, px: 2.25 }),
                minHeight: 46,
                borderRadius: 3,
                border: 1,
                borderColor: selected ? "primary.main" : "divider",
                bgcolor: selected ? "primary.main" : "background.paper",
                color: selected ? "primary.contrastText" : "text.primary",
                fontFamily: "inherit",
                fontSize: 15,
                fontWeight: selected ? 600 : 500,
                transition: "background-color 200ms, color 200ms, transform 120ms",
                "&:active": { transform: "scale(0.95)" },
                "&:focus-visible": {
                  outline: "2px solid",
                  outlineColor: "text.primary",
                },
              }}
            >
              <Box
                component="span"
                sx={{
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}
              >
                {option.label}
              </Box>
            </ButtonBase>
          );
        })}
      </Box>
    </Box>
  );
};

export default ChipRow;
