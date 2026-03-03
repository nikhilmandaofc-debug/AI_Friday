import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";

function LogoHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <Box sx={{ textAlign: "center", mb: 4 }}>
        <Typography
          variant="h4"
          sx={{
            fontWeight: 800,
            background: "linear-gradient(45deg, #7c3aed, #06b6d4)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          🚀 Intelligent Commission Platform
        </Typography>

        <Typography sx={{ mt: 1, opacity: 0.6 }}>
          AI-Powered Agent Performance Intelligence
        </Typography>
      </Box>
    </motion.div>
  );
}

export default LogoHeader;