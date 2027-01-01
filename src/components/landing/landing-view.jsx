import { useEffect } from "react";
import { Box, Button, Container, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import FitnessCenterRoundedIcon from "@mui/icons-material/FitnessCenterRounded";
import LiftingDemo from "./lifting-demo";
import QuotesSection from "./quotes-section";
import Reveal from "./reveal";
import plates from "../../images/plates-bg.webp";
import platesMobile from "../../images/plates-bg-mobile.webp";

const FEATURES = [
  {
    title: "Plan your week",
    text: "Build a split and choose the exercises for each day. Open the app and today's workout is waiting.",
  },
  {
    title: "Log every set",
    text: "Enter reps and weight as you train, with a stopwatch beside them. It saves by itself.",
  },
  {
    title: "Keep the how-to close",
    text: "Attach video links to any exercise and open them between sets.",
  },
];

const shade =
  "linear-gradient(color-mix(in srgb, var(--page-bg) 45%, transparent), color-mix(in srgb, var(--page-bg) 70%, transparent) 60%, var(--page-bg))";

const LandingView = ({ paused }) => {
  // Most visitors go to one of these next.
  useEffect(() => {
    const timer = setTimeout(() => {
      import("../log-in/log-in-view").catch(() => {});
      import("../sign-up/sign-up-view").catch(() => {});
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Box sx={{ bgcolor: "background.default" }}>
      <Box
        sx={{
          backgroundImage: {
            xs: `${shade}, url(${platesMobile})`,
            md: `${shade}, url(${plates})`,
          },
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <Container
          component="header"
          maxWidth="lg"
          sx={{ minHeight: 76, display: "flex", alignItems: "center", gap: 1 }}
        >
          <FitnessCenterRoundedIcon color="primary" />
          <Typography variant="h3" component="p" sx={{ flexGrow: 1 }}>
            Fit Track
          </Typography>
          <Button component={Link} to="/login" color="inherit">
            Log in
          </Button>
        </Container>

        <Container
          component="main"
          maxWidth="lg"
          sx={{
            minHeight: { md: "calc(100dvh - 76px)" },
            pt: { xs: 5, md: 4 },
            pb: { xs: 8, md: 12 },
            display: "grid",
            gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "1.1fr 1fr" },
            alignItems: "center",
            gap: { xs: 5, md: 8 },
          }}
        >
          <Box>
            <Typography
              component="h1"
              sx={{
                fontSize: "clamp(2.5rem, 6vw, 4.25rem)",
                fontWeight: 700,
                lineHeight: 1.08,
                letterSpacing: "-0.02em",
                textWrap: "balance",
              }}
            >
              Lift a little more than last time
            </Typography>
            <Typography
              sx={{
                mt: 2.5,
                mb: 4,
                maxWidth: 460,
                fontSize: 18,
                color: "#c9d2dc",
              }}
            >
              Fit Track remembers your reps and weights, so you always know what
              to beat.
            </Typography>
            <Button
              component={Link}
              to="/sign-up"
              variant="contained"
              sx={{ px: 4, width: { xs: "100%", sm: "auto" } }}
            >
              Create an account
            </Button>
          </Box>
          <LiftingDemo paused={paused} />
        </Container>
      </Box>

      <QuotesSection />

      <Container
        component="section"
        maxWidth="lg"
        sx={{
          py: { xs: 6, md: 10 },
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(3, 1fr)" },
          gap: { xs: 4, md: 6 },
        }}
      >
        {FEATURES.map(({ title, text }, i) => (
          <Reveal key={title} delay={i * 90}>
            <Typography variant="h2" sx={{ mb: 1 }}>
              {title}
            </Typography>
            <Typography color="text.secondary">{text}</Typography>
          </Reveal>
        ))}
      </Container>

      <Container
        component="footer"
        maxWidth="lg"
        sx={{ pb: { xs: 6, md: 8 } }}
      >
        <Reveal>
          <Box
            sx={{
              pt: { xs: 5, md: 6 },
              borderTop: 1,
              borderColor: "divider",
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              alignItems: { xs: "stretch", sm: "center" },
              justifyContent: "space-between",
              gap: 3,
            }}
          >
            <Typography variant="h1" component="h2">
              Ready for your next session?
            </Typography>
            <Button
              component={Link}
              to="/sign-up"
              variant="outlined"
              sx={{ px: 4, flexShrink: 0 }}
            >
              Create an account
            </Button>
          </Box>
        </Reveal>
      </Container>
    </Box>
  );
};

export default LandingView;
