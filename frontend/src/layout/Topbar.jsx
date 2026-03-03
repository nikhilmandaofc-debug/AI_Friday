import { AppBar, Toolbar, Typography } from "@mui/material";
import { motion } from "framer-motion";

function Topbar() {
  return (
    <AppBar position="static" sx={{ background: "transparent", boxShadow: "none" }}>
      <Toolbar>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>
            🚀 AI Commission Intelligence Platform
          </Typography>
        </motion.div>
      </Toolbar>
    </AppBar>
  );
}

export default Topbar;