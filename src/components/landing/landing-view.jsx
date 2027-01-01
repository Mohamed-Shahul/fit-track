import { useEffect } from "react";
import { Box, Button, Container, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import Brand from "../common/brand";
import LetterText from "../common/letter-text";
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
        sx={({ palette }) =>
          palette.mode === "dark" && {
            backgroundImage: {
              xs: `${shade}, url(${platesMobile})`,
              md: `${shade}, url(${plates})`,
            },
            backgroundSize: "cover",
            backgroundPosition: "center",
          }
        }
      >
        <Container
          component="header"
          maxWidth="lg"
          sx={{ minHeight: 76, display: "flex", alignItems: "center", gap: 1 }}
        >
          <Brand sx={{ mr: "auto" }} />
          <Button component={Link} to="/login" color="inherit">
            <LetterText start={!paused}>Log in</LetterText>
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
              <LetterText start={!paused}>
                Lift a little more than last time
              </LetterText>
            </Typography>
            <Typography
              sx={{
                mt: 2.5,
                mb: 4,
                maxWidth: 460,
                fontSize: 18,
                color: ({ palette }) =>
                  palette.mode === "dark" ? "#c9d2dc" : "text.secondary",
              }}
            >
              <LetterText start={!paused} delay={900}>
                izorb FitTrack remembers your reps and weights, so you always
                know what to beat.
              </LetterText>
            </Typography>
            <Button
              component={Link}
              to="/sign-up"
              variant="contained"
              sx={{ px: 4, width: { xs: "100%", sm: "auto" } }}
            >
              <LetterText start={!paused} delay={1900}>
                Create an account
              </LetterText>
            </Button>
          </Box>
          <LiftingDemo paused={paused} />
        </Container>
      </Box>

      <QuotesSection start={!paused} />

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
              <LetterText start={!paused} delay={i * 90}>
                {title}
              </LetterText>
            </Typography>
            <Typography color="text.secondary">
              <LetterText start={!paused} delay={400 + i * 90}>
                {text}
              </LetterText>
            </Typography>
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
              <LetterText start={!paused}>
                Ready for your next session?
              </LetterText>
            </Typography>
            <Button
              component={Link}
              to="/sign-up"
              variant="outlined"
              sx={{ px: 4, flexShrink: 0 }}
            >
              <LetterText start={!paused} delay={800}>
                Create an account
              </LetterText>
            </Button>
          </Box>
        </Reveal>
      </Container>
    </Box>
  );
};

export default LandingView;
