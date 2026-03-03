import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";

function KPICard({ title, value, color }) {
  return (
    <motion.div whileHover={{ scale: 1.05 }}>
      <Box
        sx={{
          width: 260,
          p: 3,
          borderRadius: 3,
          backdropFilter: "blur(20px)",
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.1)",
          boxShadow: `0 0 25px ${color}`,
        }}
      >
        <Typography sx={{ opacity: 0.7 }}>{title}</Typography>
        <Typography variant="h4" sx={{ mt: 1, fontWeight: 700 }}>
          {value}
        </Typography>
      </Box>
    </motion.div>
  );
}

export default KPICard;