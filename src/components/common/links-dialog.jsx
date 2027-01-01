import { useState } from "react";
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  TextField,
} from "@mui/material";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import DeleteOutlineRoundedIcon from "@mui/icons-material/DeleteOutlineRounded";
import { normalizeUrl } from "../../utilis/links";

/** Edits an exercise's video links. Mount it only while open, so it starts from the saved links. */
const LinksDialog = ({ exercise, onClose, onSave }) => {
  const [urls, setUrls] = useState(() => {
    const saved = (exercise.links || []).map((link) => link?.url || "");
    return saved.length ? saved : [""];
  });
  const [showErrors, setShowErrors] = useState(false);

  const isInvalid = (url) => Boolean(url.trim()) && !normalizeUrl(url);

  const handleSave = () => {
    if (urls.some(isInvalid)) {
      setShowErrors(true);
      return;
    }
    onSave(
      urls
        .map(normalizeUrl)
        .filter(Boolean)
        .map((url) => ({ url }))
    );
    onClose();
  };

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <Box
        component="form"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          handleSave();
        }}
      >
        <DialogTitle sx={{ overflowWrap: "anywhere" }}>
          Video links{exercise.name ? ` for ${exercise.name}` : ""}
        </DialogTitle>
        <DialogContent>
          {urls.map((url, i) => {
            const error = showErrors && isInvalid(url);
            return (
              <Box
                key={i}
                sx={{ display: "flex", alignItems: "flex-start", mb: 1.5 }}
              >
                <TextField
                  fullWidth
                  size="small"
                  type="url"
                  autoComplete="off"
                  autoFocus={i === urls.length - 1}
                  placeholder="https://youtube.com/…"
                  slotProps={{ htmlInput: { "aria-label": `Link ${i + 1}` } }}
                  error={error}
                  helperText={error ? "Enter a full web address." : ""}
                  value={url}
                  onChange={(e) =>
                    setUrls((prev) =>
                      prev.map((row, n) => (n === i ? e.target.value : row))
                    )
                  }
                />
                <IconButton
                  color="error"
                  edge="end"
                  aria-label={`Remove link ${i + 1}`}
                  onClick={() =>
                    setUrls((prev) => prev.filter((_, n) => n !== i))
                  }
                >
                  <DeleteOutlineRoundedIcon fontSize="small" />
                </IconButton>
              </Box>
            );
          })}
          <Button
            size="small"
            startIcon={<AddRoundedIcon />}
            onClick={() => setUrls((prev) => [...prev, ""])}
          >
            {urls.length ? "Add another link" : "Add link"}
          </Button>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button color="inherit" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" variant="contained">
            Done
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  );
};

export default LinksDialog;
