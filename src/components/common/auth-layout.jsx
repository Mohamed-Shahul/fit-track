import { Alert, Box, Link, Paper, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import FitnessCenterRoundedIcon from "@mui/icons-material/FitnessCenterRounded";

const AuthLayout = (props) => {
  const { title, error, onSubmit, children, footerText, footerLink } = props;
  return (
    <Box
      component="main"
      sx={{ minHeight: "100dvh", display: "grid", placeItems: "center", p: 2 }}
    >
      <Box sx={{ width: "100%", maxWidth: 400 }}>
        <Box
          sx={{ display: "flex", alignItems: "center", gap: 1, mb: 3 }}
        >
          <FitnessCenterRoundedIcon color="primary" />
          <Typography sx={{ fontWeight: 600, fontSize: 20 }}>
            Fit Track
          </Typography>
        </Box>
        <Paper
          component="form"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            onSubmit();
          }}
          sx={{
            p: { xs: 2.5, sm: 4 },
            border: 1,
            borderColor: "divider",
            display: "flex",
            flexDirection: "column",
            gap: 2,
          }}
        >
          <Typography variant="h1" sx={{ mb: 1 }}>
            {title}
          </Typography>
          {error ? <Alert severity="error">{error}</Alert> : null}
          {children}
          <Typography variant="body2" color="text.secondary" align="center">
            {footerText}{" "}
            <Link component={RouterLink} to={footerLink.to}>
              {footerLink.label}
            </Link>
          </Typography>
        </Paper>
      </Box>
    </Box>
  );
};

export default AuthLayout;
