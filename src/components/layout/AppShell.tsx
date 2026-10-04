import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import FastfoodOutlinedIcon from "@mui/icons-material/FastfoodOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import RestaurantMenuOutlinedIcon from "@mui/icons-material/RestaurantMenuOutlined";
import PeopleAltOutlinedIcon from "@mui/icons-material/PeopleAltOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import { AppBar, Avatar, Box, Button, Divider, Drawer, IconButton, List, ListItemButton, ListItemIcon, ListItemText, Stack, Toolbar, Typography, useMediaQuery } from "@mui/material";
import { useTheme } from "@mui/material/styles";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import type { Role } from "../../types/api";

const DRAWER_WIDTH = 256;
interface NavigationItem {
  label: string;
  to: string;
  icon: typeof DashboardOutlinedIcon;
  roles: readonly Role[];
}

const navigationItems: readonly NavigationItem[] = [
  { label: "Dashboard", to: "/dashboard", icon: DashboardOutlinedIcon, roles: ["ADMIN", "OPERATOR"] },
  { label: "Orders · Coming soon", to: "/orders", icon: ReceiptLongOutlinedIcon, roles: ["ADMIN", "OPERATOR"] },
  { label: "Foods", to: "/foods", icon: FastfoodOutlinedIcon, roles: ["ADMIN", "OPERATOR"] },
  { label: "Users", to: "/users", icon: PeopleAltOutlinedIcon, roles: ["ADMIN"] },
];

export function AppShell() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
  const [mobileOpen, setMobileOpen] = useState(false);
  const items = navigationItems.filter((item) => user && item.roles.includes(user.role));

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const drawerContent = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Toolbar sx={{ px: 2.5, gap: 1.25, minHeight: "72px !important" }}>
        <Box sx={{ display: "grid", placeItems: "center", width: 38, height: 38, borderRadius: 2.5, bgcolor: "primary.main", color: "primary.contrastText" }}>
          <RestaurantMenuOutlinedIcon fontSize="small" aria-hidden="true" />
        </Box>
        <Box>
          <Typography sx={{ fontWeight: 750, lineHeight: 1.15 }}>Food Order Platform</Typography>
          <Typography variant="caption" color="text.secondary">Operations</Typography>
        </Box>
      </Toolbar>
      <Divider />
      <Typography variant="overline" color="text.secondary" sx={{ px: 2.5, pt: 2.5, pb: 1, letterSpacing: ".09em" }}>Workspace</Typography>
      <List component="nav" aria-label="Main navigation" sx={{ px: 1.25, pt: 0 }}>
        {items.map(({ label, to, icon: Icon }) => (
          <ListItemButton
            key={to}
            component={NavLink}
            to={to}
            end
            onClick={() => setMobileOpen(false)}
            sx={{ borderRadius: 2.5, mb: 0.5, py: 1.15, color: "text.secondary", "&.active": { bgcolor: "primary.light", color: "primary.dark", "& .MuiListItemIcon-root": { color: "primary.dark" } }, "&:hover": { bgcolor: "#edf5f9" } }}
          >
            <ListItemIcon sx={{ minWidth: 40, color: "inherit" }}><Icon fontSize="small" /></ListItemIcon>
            <ListItemText primary={label} slotProps={{ primary: { sx: { fontWeight: 600, fontSize: 14 } } }} />
          </ListItemButton>
        ))}
      </List>
      <Box sx={{ mt: "auto", p: 2 }}>
        <Box sx={{ bgcolor: "#f4f8fc", border: "1px solid", borderColor: "divider", borderRadius: 2.5, p: 1.5 }}>
          <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>Signed in as</Typography>
          <Typography variant="body2" sx={{ fontWeight: 650 }} noWrap>{user?.name}</Typography>
          <Typography variant="caption" color="primary.dark">{user?.role}</Typography>
        </Box>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", bgcolor: "background.default" }}>
      <AppBar position="fixed" color="inherit" elevation={0} sx={{ borderBottom: "1px solid", borderColor: "divider", width: { md: `calc(100% - ${DRAWER_WIDTH}px)` }, ml: { md: `${DRAWER_WIDTH}px` }, bgcolor: "rgba(255,255,255,.94)", backdropFilter: "blur(12px)" }}>
        <Toolbar sx={{ minHeight: "72px !important", px: { xs: 1.5, sm: 3 } }}>
          {!isDesktop && <IconButton aria-label="Open navigation" onClick={() => setMobileOpen(true)} edge="start" sx={{ mr: 1 }}><MenuIcon /></IconButton>}
          <Typography variant="subtitle1" sx={{ fontWeight: 700, flexGrow: 1 }}>Food Order Platform</Typography>
          <Stack direction="row" spacing={{ xs: 1, sm: 1.5 }} sx={{ alignItems: "center" }}>
            <Avatar sx={{ width: 34, height: 34, bgcolor: "primary.light", color: "primary.dark", fontSize: 14, fontWeight: 700 }} aria-hidden="true">
              {user?.name.slice(0, 1).toUpperCase()}
            </Avatar>
            <Box sx={{ display: { xs: "none", sm: "block" }, minWidth: 0 }}>
              <Typography variant="body2" sx={{ fontWeight: 650 }} noWrap>{user?.name}</Typography>
              <Typography variant="caption" color="text.secondary">{user?.role}</Typography>
            </Box>
            <Button variant="text" color="inherit" startIcon={<LogoutOutlinedIcon />} onClick={handleLogout} aria-label="Sign out">
              <Box sx={{ display: { xs: "none", sm: "block" } }}>Sign out</Box>
            </Button>
          </Stack>
        </Toolbar>
      </AppBar>
      <Box component="nav" aria-label="Workspace navigation">
        <Drawer
          variant={isDesktop ? "permanent" : "temporary"}
          open={isDesktop || mobileOpen}
          onClose={() => setMobileOpen(false)}
          ModalProps={{ keepMounted: true }}
          sx={{ width: DRAWER_WIDTH, flexShrink: 0, "& .MuiDrawer-paper": { width: DRAWER_WIDTH, boxSizing: "border-box", borderRight: "1px solid", borderColor: "divider", bgcolor: "#fff" } }}
        >
          {drawerContent}
        </Drawer>
      </Box>
      <Box component="main" id="main-content" sx={{ flexGrow: 1, minWidth: 0, px: { xs: 2, sm: 3, lg: 4 }, pb: 5 }}>
        <Toolbar sx={{ minHeight: "72px !important" }} />
        <Box sx={{ maxWidth: 1440, mx: "auto", pt: { xs: 2.5, sm: 3.5 } }}><Outlet /></Box>
      </Box>
    </Box>
  );
}
