import React from "react";
import ReactDOM from "react-dom/client";
import { Provider, useDispatch, useSelector } from "react-redux";
import { BrowserRouter, Routes, Route, Link, useNavigate } from "react-router-dom";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import Login from "./pages/Login";
import UserProfile from "./pages/UserProfile";
import UserManagement from "./pages/UserManagement";
import { store as devStore } from "./devStore";
import AuthGuard from "./authGuard";
import { logout, selectCurrentUser } from "./utils/userSliceBridge";

const AppHeader: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const currentUser = useSelector(selectCurrentUser);

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <AppBar position="static" color="primary" enableColorOnDark>
      <Toolbar>
        <Typography variant="h5" sx={{ flexGrow: 1 }}>
          AuthApp
        </Typography>
        <Box sx={{ display: "flex", gap: 2 }}>
          <Button color="inherit" component={Link} to="/profile">
            Profile
          </Button>
          <Button color="inherit" component={Link} to="/users">
            User Management
          </Button>
          {currentUser?.isAuthenticated && (
            <Button color="inherit" onClick={handleLogout}>
              Logout
            </Button>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

// Detect if running standalone (directly on port 3001)
const isStandalone = !!document.getElementById("root");

if (isStandalone) {
  const container = document.getElementById("root");
  const root = ReactDOM.createRoot(container!);

  root.render(
    <React.StrictMode>
      <Provider store={devStore}>
        <BrowserRouter>
          <AppHeader />
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/login" element={<Login />} />
            <Route
              path="/profile"
              element={
                <AuthGuard>
                  <UserProfile />
                </AuthGuard>
              }
            />
            <Route
              path="/users"
              element={
                <AuthGuard>
                  <UserManagement />
                </AuthGuard>
              }
            />
          </Routes>
        </BrowserRouter>
      </Provider>
    </React.StrictMode>
  );
}
