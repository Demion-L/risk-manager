import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../auth/useAuth";
import {
  Box,
  Button,
  TextField,
  Paper,
  Typography,
  Stack,
} from "@mui/material";

export default function Login() {
  const [username, setUsername] = useState("");
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const trimmed = username.trim();
    if (!trimmed) return;

    login(trimmed);
    navigate("/risks");
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      height="100vh"
      sx={{ bgcolor: "#f3f3f3" }}
    >
      <Paper elevation={3} sx={{ p: 4, width: 360 }}>
        <form onSubmit={handleSubmit}>
          <Stack spacing={2}>
            <Typography variant="h5" textAlign="center">
              Login
            </Typography>

            <TextField
              autoFocus
              label="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              fullWidth
            />

            <Button
              type="submit"
              variant="contained"
              size="large"
              disabled={!username.trim()}
            >
              Continue
            </Button>
          </Stack>
        </form>
      </Paper>
    </Box>
  );
}
