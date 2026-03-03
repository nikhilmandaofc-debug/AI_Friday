import { Box, TextField, Typography, Button } from "@mui/material";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import LogoHeader from "../components/LogoHeader";

function AgentLogin() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        height: "100vh",
        background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "white",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Glow Background */}
      <Box
        sx={{
          position: "absolute",
          width: 500,
          height: 500,
          background: "radial-gradient(circle, #06b6d455, transparent)",
          bottom: -100,
          right: -100,
          filter: "blur(120px)",
        }}
      />

      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
        <Box
          sx={{
            width: 420,
            p: 5,
            borderRadius: 4,
            backdropFilter: "blur(20px)",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            boxShadow: "0 0 40px rgba(6,182,212,0.4)",
          }}
        >
          <LogoHeader />

          <Typography variant="h5" sx={{ mb: 3, textAlign: "center", fontWeight: 600 }}>
            Agent Login
          </Typography>

          <TextField
            fullWidth
            label="Agent ID / Email"
            variant="outlined"
            sx={{ mb: 3, input: { color: "white" }, label: { color: "#aaa" } }}
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            variant="outlined"
            sx={{ mb: 4, input: { color: "white" }, label: { color: "#aaa" } }}
          />

          <Button
            fullWidth
            variant="contained"
            sx={{
              background: "linear-gradient(45deg, #06b6d4, #7c3aed)",
              fontWeight: 600,
            }}
            onClick={() => navigate("/agent-dashboard")}
          >
            Login as Agent
          </Button>
        </Box>
      </motion.div>
    </Box>
  );
}

export default AgentLogin;