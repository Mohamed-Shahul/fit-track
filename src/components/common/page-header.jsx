import { Box, Container } from "@mui/material";

const PageHeader = ({ children }) => (
  <Box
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
      sx={{ minHeight: 60, display: "flex", alignItems: "center", gap: 1 }}
    >
      {children}
    </Container>
  </Box>
);

export default PageHeader;
