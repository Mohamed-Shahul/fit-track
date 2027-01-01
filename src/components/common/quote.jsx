import { Box, Typography } from "@mui/material";
import LetterText from "./letter-text";

/** `animate` brings the Arabic in word by word, then the rest by letter. */
const Quote = ({ quote, animate = true, start }) => {
  const text = (children, props) =>
    animate ? (
      <LetterText start={start} {...props}>
        {children}
      </LetterText>
    ) : (
      children
    );

  return (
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
        {text(quote.arabic, { by: "word", delay: 500 })}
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
        {text(quote.english, { delay: 1900 })}
      </Typography>
      <Typography
        component="figcaption"
        sx={{ mt: 1.5, color: "primary.main", fontWeight: 500 }}
      >
        {text(quote.source, { delay: 3400 })}
      </Typography>
    </Box>
  );
};

export default Quote;
