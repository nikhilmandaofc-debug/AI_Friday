import { Box, Typography, Button } from "@mui/material";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import Tilt from "react-parallax-tilt";

function RoleSelection() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        height: "100vh",
        width: "100%",
        position: "relative",
        overflow: "hidden",
        background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        color: "white",
      }}
    >
      {/* Glow Effects */}
      <Box
        sx={{
          position: "absolute",
          width: 500,
          height: 500,
          background: "radial-gradient(circle, #7c3aed55, transparent)",
          top: -100,
          left: -100,
          filter: "blur(120px)",
          animation: "float 8s ease-in-out infinite",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          width: 400,
          height: 400,
          background: "radial-gradient(circle, #06b6d455, transparent)",
          bottom: -100,
          right: -100,
          filter: "blur(120px)",
          animation: "float 10s ease-in-out infinite",
        }}
      />

      {/* Title */}
      <motion.div
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <Typography variant="h3" sx={{ fontWeight: 700, textAlign: "center" }}>
          🚀 Intelligent Commission Platform
        </Typography>
        <Typography sx={{ mt: 2, opacity: 0.7, textAlign: "center", maxWidth: 600 }}>
          AI-powered agent performance tracking and automated commission intelligence.
        </Typography>
      </motion.div>

      {/* Cards */}
      <Box sx={{ display: "flex", gap: 6, mt: 8, flexWrap: "wrap", justifyContent: "center" }}>
        {/* Admin */}
        <Tilt glareEnable glareMaxOpacity={0.3} scale={1.05} tiltMaxAngleX={15} tiltMaxAngleY={15}>
          <Box
            sx={{
              width: 320,
              height: 240,
              borderRadius: 4,
              backdropFilter: "blur(20px)",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              boxShadow: "0 0 40px rgba(124,58,237,0.4)",
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: 700 }}>
              Admin Portal
            </Typography>
            <Typography sx={{ mt: 2, opacity: 0.7, px: 3, textAlign: "center" }}>
              Manage agents, analytics, commissions and AI insights.
            </Typography>
            <Button
              variant="contained"
              sx={{
                mt: 3,
                background: "linear-gradient(45deg, #7c3aed, #06b6d4)",
              }}
              onClick={() => navigate("/admin-login")}
            >
              Enter as Admin
            </Button>
          </Box>
        </Tilt>

        {/* Agent */}
        <Tilt glareEnable glareMaxOpacity={0.3} scale={1.05} tiltMaxAngleX={15} tiltMaxAngleY={15}>
          <Box
            sx={{
              width: 320,
              height: 240,
              borderRadius: 4,
              backdropFilter: "blur(20px)",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.1)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              boxShadow: "0 0 40px rgba(6,182,212,0.4)",
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: 700 }}>
              Agent Portal
            </Typography>
            <Typography sx={{ mt: 2, opacity: 0.7, px: 3, textAlign: "center" }}>
              Track KPIs, commissions and performance metrics.
            </Typography>
            <Button
              variant="contained"
              sx={{
                mt: 3,
                background: "linear-gradient(45deg, #06b6d4, #7c3aed)",
              }}
              onClick={() => navigate("/agent-login")}
            >
              Enter as Agent
            </Button>
          </Box>
        </Tilt>
      </Box>

      <style>
        {`
          @keyframes float {
            0% { transform: translateY(0px); }
            50% { transform: translateY(30px); }
            100% { transform: translateY(0px); }
          }
        `}
      </style>
    </Box>
  );
}

export default RoleSelection;