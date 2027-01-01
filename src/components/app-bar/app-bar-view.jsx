import { useState } from "react";
import {
  Box,
  Divider,
  IconButton,
  ListItemIcon,
  Menu,
  MenuItem,
  Typography,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import AccountCircleRoundedIcon from "@mui/icons-material/AccountCircleRounded";
import FitnessCenterRoundedIcon from "@mui/icons-material/FitnessCenterRounded";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import PaletteRoundedIcon from "@mui/icons-material/PaletteRounded";
import ThemeDialog from "./theme-dialog";
import PageHeader from "../common/page-header";
import ConfirmDialog from "../common/confirm-dialog";
import { logout } from "../../utilis/auth";

const AppBarView = () => {
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);
  const [isThemeOpen, setIsThemeOpen] = useState(false);
  const [isLogOut, setIsLogOut] = useState(false);

  return (
    <PageHeader>
      <FitnessCenterRoundedIcon color="primary" />
      <Typography variant="h3" component="p" sx={{ flexGrow: 1 }}>
        Fit Track
      </Typography>
      <IconButton
        edge="end"
        aria-label="Account"
        aria-haspopup="menu"
        onClick={(e) => setAnchorEl(e.currentTarget)}
      >
        <AccountCircleRoundedIcon />
      </IconButton>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={() => setAnchorEl(null)}
      >
        <Box sx={{ px: 2, py: 1, maxWidth: 260 }}>
          <Typography noWrap sx={{ fontWeight: 600 }}>
            {localStorage.getItem("USER_NAME")}
          </Typography>
          <Typography noWrap variant="body2" color="text.secondary">
            {localStorage.getItem("USER_EMAIL")}
          </Typography>
        </Box>
        <Divider sx={{ my: 1 }} />
        <MenuItem
          onClick={() => {
            setAnchorEl(null);
            setIsThemeOpen(true);
          }}
        >
          <ListItemIcon>
            <PaletteRoundedIcon fontSize="small" />
          </ListItemIcon>
          Theme color
        </MenuItem>
        <MenuItem
          onClick={() => {
            setAnchorEl(null);
            setIsLogOut(true);
          }}
        >
          <ListItemIcon>
            <LogoutRoundedIcon fontSize="small" />
          </ListItemIcon>
          Log out
        </MenuItem>
      </Menu>

      <ThemeDialog open={isThemeOpen} onClose={() => setIsThemeOpen(false)} />

      <ConfirmDialog
        open={isLogOut}
        title="Log out of Fit Track?"
        confirmLabel="Log out"
        onClose={() => setIsLogOut(false)}
        onConfirm={() => {
          logout();
          navigate("/", { replace: true });
        }}
      />
    </PageHeader>
  );
};

export default AppBarView;
