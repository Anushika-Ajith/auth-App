import React, { useState } from "react";
import {
  Avatar,
  Box,
  Button,
  IconButton,
  InputAdornment,
  Paper,
  TextField,
  Typography,
  CircularProgress,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import { login } from "../utils/userSliceBridge";
import { loginApi } from "../api/authApi";
import { validateEmail, validatePassword } from "../utils/validationBridge";

const Login: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("alice@example.com");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);

  // UI state
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // validations
    const emailErr = validateEmail(email);
    const passErr = validatePassword(password);
    if (emailErr || passErr) {
      setError(emailErr || passErr);
      setLoading(false);
      return;
    }

    try {
      const user = await loginApi(email, password);
      if (user) {
        const userWithName = { ...user, name: name || user.name };

        // ✅ dispatch login (works in host + standalone)
        dispatch(login(userWithName));

        if (remember) {
          localStorage.setItem("user", JSON.stringify(userWithName));
        }

        // navigate to home/dashboard
        navigate("/", { replace: true });
      } else {
        setError("Invalid credentials. Try again.");
      }
    } catch (err) {
      console.error(err);
      setError("Login failed. Please check your credentials.");
    } finally {
      setLoading(false);
    }
  };

  return (
 <Box display="flex" justifyContent="center" alignItems="center" sx={{ px: 1, py: 4 }}>
  <Paper
    elevation={6}
    sx={{
      width: "100%",
      maxWidth: 420,
      p: { xs: 2, sm: 3 },
      borderRadius: 2,
    }}
  >
    <Box display="flex" flexDirection="column" alignItems="center" mb={1}>
      <Avatar sx={{ m: 1, bgcolor: "primary.main" }}>
        <LockOutlinedIcon />
      </Avatar>
      <Typography component="h1" variant="h5">
        Sign in
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mt: 1, textAlign: "center" }}>
        Sign in to access booking and your profile
      </Typography>

      {/* 🔹 Credentials Info */}
      <Box
        sx={{
          mt: 2,
          p: 1.5,
          bgcolor: "#f5f5f5",
          borderRadius: 1,
          width: "100%",
          fontSize: "0.85rem",
        }}
      >
        <Typography variant="subtitle2" sx={{ mb: 0.5 }}>
          Demo Credentials:
        </Typography>
        <Typography variant="body2" color="text.secondary">
          <strong>Admin</strong>: alice@example.com / Admin@123
        </Typography>
        <Typography variant="body2" color="text.secondary">
          <strong>User</strong>: bob@example.com / User@123
        </Typography>
      </Box>
    </Box>

    <Box component="form" onSubmit={onSubmit} noValidate sx={{ mt: 2 }}>
      <TextField
        label="Full name"
        variant="outlined"
        fullWidth
        margin="normal"
        value={name}
        onChange={(e) => setName(e.target.value)}
        autoComplete="name"
        placeholder="Alice Johnson"
      />

      <TextField
        label="Email address"
        variant="outlined"
        fullWidth
        margin="normal"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        autoComplete="email"
        type="email"
        required
      />

      <TextField
        label="Password"
        variant="outlined"
        fullWidth
        margin="normal"
        type={showPassword ? "text" : "password"}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        autoComplete="current-password"
        required
        InputProps={{
          endAdornment: (
            <InputAdornment position="end">
              <IconButton
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((s) => !s)}
                edge="end"
                size="large"
              >
                {showPassword ? <VisibilityOff /> : <Visibility />}
              </IconButton>
            </InputAdornment>
          ),
        }}
      />

      {error && (
        <Typography variant="body2" color="error" sx={{ mt: 2 }}>
          {error}
        </Typography>
      )}

      <Button
        type="submit"
        variant="contained"
        fullWidth
        sx={{ mt: 3, mb: 1, py: 1.25 }}
        disabled={loading}
      >
        {loading ? (
          <Box display="flex" alignItems="center" justifyContent="center">
            <CircularProgress size={20} sx={{ mr: 1 }} />
            Signing in...
          </Box>
        ) : (
          "Sign In"
        )}
      </Button>
    </Box>
  </Paper>
</Box>

  );
};

export default Login;
