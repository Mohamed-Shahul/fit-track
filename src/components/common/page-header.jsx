import { useEffect, useRef } from "react";
import { Box, Container } from "@mui/material";

/**
 * Keeps a sticky bar in sight while the phone's keyboard is open. The keyboard
 * slides the visible area down the page, which would leave the bar above it.
 */
const useStayVisible = (ref) => {
  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return undefined;
    const follow = () => {
      // When pinch-zoomed the offset is the user's own panning, so ignore it.
      const isZoomed = viewport.scale > 1.01;
      const offset = isZoomed ? 0 : Math.max(0, viewport.offsetTop);
      ref.current.style.transform = offset ? `translateY(${offset}px)` : "";
    };
    follow();
    viewport.addEventListener("resize", follow);
    viewport.addEventListener("scroll", follow);
    return () => {
      viewport.removeEventListener("resize", follow);
      viewport.removeEventListener("scroll", follow);
    };
  }, [ref]);
};

const PageHeader = ({ children }) => {
  const ref = useRef(null);
  useStayVisible(ref);

  return (
    <Box
      ref={ref}
      component="header"
      sx={{
        position: "sticky",
        top: 0,
        zIndex: "appBar",
        bgcolor: "background.default",
        borderBottom: 1,
        borderColor: "divider",
      }}
    >
      <Container
        maxWidth="md"
        sx={{ minHeight: 68, display: "flex", alignItems: "center", gap: 1 }}
      >
        {children}
      </Container>
    </Box>
  );
};

export default PageHeader;
