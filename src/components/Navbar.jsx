import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemText,
  Box,
  Switch
} from "@mui/material";

import MenuIcon from "@mui/icons-material/Menu";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const menuItems = [
    { text: "Home", path: "/" },
    { text: "Build Resume", path: "/builder" }
  ];

  const handleNavigate = (path) => {
    navigate(path);
    setOpen(false);
  };

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle("dark", !darkMode);
  };

  return (
    <>
      <AppBar
        position="static"
        sx={{
          backgroundColor: darkMode ? "#1e1e1e" : "#1976d2"
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>

          {/* LEFT - LOGO */}
          <Typography sx={{ fontWeight: "bold" }}>
            ATS Resume Builder
          </Typography>

          {/* RIGHT - DESKTOP MENU */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              gap: 2
            }}
          >
            {menuItems.map((item) => (
              <Button
                key={item.text}
                color="inherit"
                onClick={() => handleNavigate(item.path)}
              >
                {item.text}
              </Button>
            ))}

            {/* THEME TOGGLE */}
            <Switch checked={darkMode} onChange={toggleTheme} />
          </Box>

          {/* MOBILE MENU ICON */}
          <IconButton
            color="inherit"
            sx={{ display: { xs: "flex", md: "none" } }}
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </IconButton>

        </Toolbar>
      </AppBar>

      {/* MOBILE DRAWER */}
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <List sx={{ width: 220 }}>

          {menuItems.map((item) => (
            <ListItem
              button
              key={item.text}
              onClick={() => handleNavigate(item.path)}
            >
              <ListItemText primary={item.text} />
            </ListItem>
          ))}

          {/* THEME TOGGLE MOBILE */}
          <ListItem>
            <Switch checked={darkMode} onChange={toggleTheme} />
          </ListItem>

        </List>
      </Drawer>
    </>
  );
}