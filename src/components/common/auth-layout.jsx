import { useEffect } from "react";
import { Alert, Box, Link, Paper, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import FitnessCenterRoundedIcon from "@mui/icons-material/FitnessCenterRounded";
import { preloadDatabase } from "../../services/user-service";

const AuthLayout = (props) => {
  const { title, error, onSubmit, children, footerText, footerLink } = props;

  // Fetch the database code while the form is being filled in.
  useEffect(() => preloadDatabase(), []);

  return (
    <Box
      component="main"
      sx={{ minHeight: "100dvh", display: "grid", placeItems: "center", p: 2 }}
    >
      <Box sx={{ width: "100%", maxWidth: 440 }}>
        <Box
          component={RouterLink}
          to="/"
          sx={{
            color: "inherit",
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 1.25,
            mb: 3,
          }}
        >
          <FitnessCenterRoundedIcon color="primary" />
          <Typography variant="h2" component="p">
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
            p: { xs: 3, sm: 5 },
            border: 1,
            borderColor: "divider",
            display: "flex",
            flexDirection: "column",
            gap: 2.5,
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
