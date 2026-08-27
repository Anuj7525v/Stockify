import React, { useState } from "react";
import {
  Box,
  Paper,
  TextField,
  Typography,
  IconButton,
  InputAdornment,
  Button,
} from "@mui/material";
import { Visibility, VisibilityOff } from "@mui/icons-material";
import axios from "axios";
// import { useNavigate } from "react-router-dom";
function Signup() {
  const [isSignup, setIsSignup] = useState(true); // true = signup page, false = login page

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  // const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ----------------- Submit -----------------
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (isSignup) {
        // SIGNUP API
        const res = await axios.post(`${import.meta.env.VITE_STOCKIFY_URL}/signup`, formData);
        setMessage(res.data.message);
        setFormData({ name: "", email: "", password: "" });
        setTimeout(() => {
          setIsSignup(false);
        }, 500);
      } else {
        // LOGIN API
        const res = await axios.post(`${import.meta.env.VITE_STOCKIFY_URL}/login`, {
          email: formData.email,
          password: formData.password,
        });
        setMessage(res.data.message);

        const token = res.data.token;
        const user = res.data.user;

        window.location.href = `${import.meta.env.VITE_DASHBOARD_URL}/?token=${encodeURIComponent(token)}&name=${encodeURIComponent(user.name)}&email=${encodeURIComponent(user.email)}`;
      }

      setFormData({ name: "", email: "", password: "" });
    } catch (error) {
      setMessage(error.response?.data?.message || "Something went wrong");
    }
  };

  // ---------------- UI SECTION -----------------
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      sx={{ backgroundColor: "#f4f6f8" }}
    >
      <Paper elevation={3} sx={{ p: 5, width: 400 }}>
        <Typography variant="h5" fontWeight={600} mb={3} textAlign="center">
          {isSignup ? "Create an Account" : "Login to Your Account"}
        </Typography>

        <form onSubmit={handleSubmit}>
          {/* Show Name only in Signup */}
          {isSignup && (
            <TextField
              label="Full Name"
              name="name"
              variant="outlined"
              fullWidth
              margin="normal"
              value={formData.name}
              onChange={handleChange}
              required
            />
          )}

          <TextField
            label="Email Address"
            name="email"
            variant="outlined"
            fullWidth
            margin="normal"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <TextField
            label="Password"
            name="password"
            variant="outlined"
            fullWidth
            margin="normal"
            type={showPassword ? "text" : "password"}
            value={formData.password}
            onChange={handleChange}
            required
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={() => setShowPassword(!showPassword)}>
                    {showPassword ? <VisibilityOff /> : <Visibility />}
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />

          <Button
            type="submit"
            variant="contained"
            fullWidth
            sx={{ mt: 2, py: 1.2 }}
          >
            {isSignup ? "Sign Up" : "Login"}
          </Button>
        </form>

        {message && (
          <Typography
            mt={2}
            textAlign="center"
            color={message.includes("Success") ? "green" : "red"}
          >
            {message}
          </Typography>
        )}

        {/* Toggle Button */}
        <Typography textAlign="center" mt={2}>
          {isSignup ? "Already have an account?" : "Don’t have an account?"}
          <Button
            onClick={() => setIsSignup(!isSignup)}
            sx={{ textTransform: "none", ml: 1 }}
          >
            {isSignup ? "Login" : "Signup"}
          </Button>
        </Typography>
      </Paper>
    </Box>
  );
}

export default Signup;
