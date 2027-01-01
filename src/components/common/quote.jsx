import { Box, Typography } from "@mui/material";

const Quote = ({ quote }) => (
  <Box component="figure" sx={{ m: 0, textAlign: "center" }}>
    <Typography
      component="blockquote"
      lang="ar"
      dir="rtl"
      sx={{
        m: 0,
        fontFamily: "Amiri, 'Geeza Pro', 'Traditional Arabic', serif",
        fontSize: "clamp(1.625rem, 4.4vw, 2.625rem)",
        lineHeight: 2,
        textWrap: "balance",
      }}
    >
      {quote.arabic}
    </Typography>
    <Typography
      color="text.secondary"
      sx={{
        mt: 2,
        mx: "auto",
        maxWidth: 620,
        fontSize: 17,
        textWrap: "balance",
      }}
    >
      {quote.english}
    </Typography>
    <Typography
      component="figcaption"
      sx={{ mt: 1.5, color: "primary.main", fontWeight: 500 }}
    >
      {quote.source}
    </Typography>
  </Box>
);

export default Quote;
