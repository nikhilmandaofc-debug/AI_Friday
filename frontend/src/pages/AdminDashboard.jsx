import { Box, Typography, IconButton } from "@mui/material";
import { useState } from "react";
import MenuIcon from "@mui/icons-material/Menu";
import AdminSidebar from "../components/AdminSidebar";
import KPICard from "../components/KPICard";
import ChatDrawer from "../components/ChatDrawer";
import AddAgentForm from "../components/AddAgentForm";
import { motion } from "framer-motion";
import RemoveAgentTable from "../components/RemoveAgentTable";
import AgentPerformance from "../components/AgentPerformance";

function AdminDashboard() {
  const [selected, setSelected] = useState("Dashboard Overview");
  const [chatOpen, setChatOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <Box sx={{ display: "flex", background: "#0f0c29", minHeight: "100vh" }}>
      
      {sidebarOpen && (
        <motion.div
          initial={{ x: -250 }}
          animate={{ x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <AdminSidebar selected={selected} setSelected={setSelected} />
        </motion.div>
      )}

      <Box sx={{ flex: 1, p: 4, color: "white" }}>
        
        <Box sx={{ display: "flex", alignItems: "center", mb: 4 }}>
          <IconButton
            onClick={() => setSidebarOpen(!sidebarOpen)}
            sx={{
              color: "white",
              mr: 2,
              background: "rgba(255,255,255,0.05)",
            }}
          >
            <MenuIcon />
          </IconButton>

          <Typography
            variant="h4"
            sx={{
              fontWeight: 700,
              background: "linear-gradient(45deg,#7c3aed,#06b6d4)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {selected}
          </Typography>
        </Box>

        {/* Dashboard Overview */}
        {selected === "Dashboard Overview" && (
          <Box sx={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
            <KPICard title="Total Agents" value="125" color="#7c3aed" />
            <KPICard title="Total Policies" value="842" color="#06b6d4" />
            <KPICard title="Total Commission Paid" value="$1.2M" color="#22c55e" />
            <KPICard title="Anomalies Detected" value="3" color="#ef4444" />
          </Box>
        )}

        {/* ADD NEW AGENT SCREEN */}
        {selected === "Add New Agent" && (
          <AddAgentForm />
        )}

        {selected === "Remove Agent" && <RemoveAgentTable />}

        {selected === "Agent Performance" && <AgentPerformance />}

        {selected === "Add Policies" && (
          <Typography>Add Policies UI Coming Next</Typography>
        )}

        {selected === "Commission Rules" && (
          <Typography>Commission Rules Builder Coming Next</Typography>
        )}

        {selected === "Generate Audit Reports" && (
          <Typography>Audit Report Export Coming Next</Typography>
        )}
      </Box>

      <ChatDrawer open={chatOpen} setOpen={setChatOpen} />
    </Box>
  );
}

export default AdminDashboard;