import { useEffect, useRef } from "react";
import { Box, ButtonBase, Typography } from "@mui/material";

/** A labelled, horizontally scrolling single choice. `options` is [{ value, label }]. */
const ChipRow = ({ label, options, value, onChange }) => {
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
      <Typography variant="body2" color="text.secondary" sx={{ mb: 0.75 }}>
        {label}
      </Typography>
      <Box
        ref={rowRef}
        sx={{
          position: "relative",
          display: "flex",
          gap: 1,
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
                flexShrink: 0,
                maxWidth: 240,
                minHeight: 40,
                px: 2,
                borderRadius: 5,
                border: 1,
                borderColor: selected ? "primary.main" : "divider",
                bgcolor: selected ? "primary.main" : "background.paper",
                color: selected ? "primary.contrastText" : "text.primary",
                fontFamily: "inherit",
                fontSize: 14,
                fontWeight: selected ? 600 : 500,
                transition: "background-color 150ms, color 150ms",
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
