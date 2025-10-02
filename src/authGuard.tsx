import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "./devStore";
import { useLocation, useNavigate } from "react-router-dom";
import { Snackbar, Alert } from "@mui/material";
import { selectCurrentUser } from "./utils/userSliceBridge";

interface AuthGuardProps {
  children: React.ReactNode;  
}

const AuthGuard: React.FC<AuthGuardProps> = ({ children }) => {
  const currentUser = useSelector(selectCurrentUser);
  const isAuthenticated = !!currentUser?.isAuthenticated;

  const location = useLocation();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      setOpen(true);
      const timer = setTimeout(() => {
        navigate("/login", { replace: true, state: { from: location } });
      }, 600);
      return () => clearTimeout(timer);
    }
  }, [isAuthenticated, location, navigate]);

  const handleClose = () => setOpen(false);

  if (!isAuthenticated) {
    return (
      <Snackbar
        open={open}
        autoHideDuration={3000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert severity="warning" onClose={handleClose} sx={{ width: "100%" }}>
          Please log in to access this page.
        </Alert>
      </Snackbar>
    );
  }

  return <>{children}</>;
};

export default AuthGuard;
