import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Box, Paper, Typography, Button } from "@mui/material";
import { selectCurrentUser } from "../utils/userSliceBridge";


interface RootStateLike {
  user?: { isAuthenticated: boolean; name: string | null; email: string | null };
}

const UserProfile: React.FC = () => {
  const dispatch = useDispatch();
  const user = useSelector((s: RootStateLike) => s.user);

  const currentUser = useSelector(selectCurrentUser)


  if (!currentUser?.email) {
    return (
      <Box display="flex" justifyContent="center" mt={6}>
        <Paper sx={{ p: 3, width: 360, textAlign: "center" }}>
          <Typography variant="h6">Not signed in</Typography>
          <Typography variant="body2" sx={{ mt: 1 }}>
            Go to Login and sign in first.
          </Typography>
        </Paper>
      </Box>
    );
  }

  return (
    <Box display="flex" justifyContent="center" mt={6}>
      <Paper sx={{ p: 3, width: 420 }}>
        <Typography variant="h6" gutterBottom>My Profile</Typography>
        <Typography>Name: {currentUser?.name}</Typography>
        <Typography>Email: {currentUser?.email}</Typography>
      </Paper>
    </Box>
  );
};

export default UserProfile;
