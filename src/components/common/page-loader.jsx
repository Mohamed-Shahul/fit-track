import { Box, CircularProgress } from "@mui/material";

const PageLoader = () => (
  <Box sx={{ minHeight: "100dvh", display: "grid", placeItems: "center" }}>
    <CircularProgress aria-label="Loading" />
  </Box>
);

export default PageLoader;
