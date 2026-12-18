import { useState } from "react";
import {
  AppBar,
  Box,
  Button,
  Container,
  Toolbar,
  Typography,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import RestaurantMenuIcon from "@mui/icons-material/RestaurantMenu";
import MenuIcon from "@mui/icons-material/Menu";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useCart } from "../../context/CartContext";

const navLinkStyles = {
  color: "inherit",
  textDecoration: "none",
};

const MainNavBar = () => {
  const [open, setOpen] = useState(false);

  const { isAuthenticated, logout, user } = useAuth();
  const { items } = useCart();
  const navigate = useNavigate();

  const cartCount = items.reduce((total, item) => total + item.quantity, 0);

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate("/");
  };

  const isCustomer = user?.role === "customer" || user?.role === "user";
  const isAdmin = user?.role === "admin";
  const isWaiter = user?.role === "waiter";
  const isKitchen = user?.role === "kitchen";

  const menuItems = [
    { label: "Home", path: "/", show: true },
    { label: "Menu", path: "/menu", show: true },

    { label: `Cart(${cartCount})`, path: "/cart", show: true },

    { label: "Login", path: "/login", show: !isAuthenticated },
    { label: "Register", path: "/register", show: !isAuthenticated },

    {
      label: "My Reservations",
      path: "/my-reservations",
      show: isAuthenticated && isCustomer,
    },
    {
      label: "Reserve Table",
      path: "/reserve-table",
      show: isAuthenticated && isCustomer,
    },

    {
      label: "POS",
      path: "/pos",
      show: isAuthenticated && (isAdmin || isWaiter),
    },
    { label: "Orders", path: "/orders", show: isAuthenticated && isWaiter },

    { label: "Dashboard", path: "/admin", show: isAuthenticated && isAdmin },
    {
      label: "Manage Orders",
      path: "/admin/orders",
      show: isAuthenticated && isAdmin,
    },
    {
      label: "Manage Tables",
      path: "/admin/tables",
      show: isAuthenticated && isAdmin,
    },
    {
      label: "Reservations",
      path: "/admin/reservations",
      show: isAuthenticated && isAdmin,
    },
    {
      label: "Manage Menu",
      path: "/admin/menu",
      show: isAuthenticated && isAdmin,
    },
    {
      label: "Kitchen",
      path: "/kitchen",
      show: isAuthenticated && (isAdmin || isKitchen),
    },
    {
      label: "Manage Staff",
      path: "/admin/staff",
      show: isAuthenticated && isAdmin,
    },
  ];

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "rgba(255,255,255,0.9)",
        color: "text.primary",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Container maxWidth="xl">
        <Toolbar sx={{ px: 0, justifyContent: "space-between" }}>
          <Box
            component={RouterLink}
            to="/"
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              textDecoration: "none",
              color: "inherit",
            }}
          >
            <RestaurantMenuIcon color="primary" />
            <Typography variant="h6" sx={{ fontWeight: 800 }}>
              Keerthy&apos;s Kitchen
            </Typography>
          </Box>

          {/* Desktop Navbar */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              gap: 1,
              flexWrap: "wrap",
            }}
          >
            {menuItems
              .filter((item) => item.show)
              .map((item) => (
                <Button
                  key={item.label}
                  component={RouterLink}
                  to={item.path}
                  sx={navLinkStyles}
                >
                  {item.label}
                </Button>
              ))}

            {isAuthenticated && (
              <Button
                variant="contained"
                color="primary"
                onClick={handleLogout}
              >
                Logout
              </Button>
            )}
          </Box>

          {/* Mobile Hamburger */}
          <IconButton
            sx={{ display: { xs: "flex", md: "none" } }}
            onClick={() => setOpen(true)}
          >
            <MenuIcon />
          </IconButton>

          {/* Mobile Drawer */}
          <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
            <List sx={{ width: 260 }}>
              {menuItems
                .filter((item) => item.show)
                .map((item) => (
                  <ListItem key={item.label} disablePadding>
                    <ListItemButton
                      component={RouterLink}
                      to={item.path}
                      onClick={() => setOpen(false)}
                    >
                      <ListItemText primary={item.label} />
                    </ListItemButton>
                  </ListItem>
                ))}

              {isAuthenticated && (
                <ListItem disablePadding>
                  <ListItemButton onClick={handleLogout}>
                    <ListItemText primary="Logout" />
                  </ListItemButton>
                </ListItem>
              )}
            </List>
          </Drawer>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default MainNavBar;
