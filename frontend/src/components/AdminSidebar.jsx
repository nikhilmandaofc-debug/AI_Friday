import { Box, Typography, List, ListItemButton, ListItemText } from "@mui/material";
import { motion } from "framer-motion";

const menuItems = [
  "Dashboard Overview",
  "Add New Agent",
  "Remove Agent",
  "Agent Performance",
  "Add Policies",
  "Commission Rules",
  "Generate Audit Reports",
  "AI Assistant",
];

function AdminSidebar({ selected, setSelected }) {
  return (
    <Box
      sx={{
        width: 260,
        height: "100vh",
        backdropFilter: "blur(20px)",
        background: "rgba(255,255,255,0.05)",
        borderRight: "1px solid rgba(255,255,255,0.1)",
        p: 3,
        color: "white",
      }}
    >
      <Typography
        variant="h6"
        sx={{
          fontWeight: 700,
          mb: 4,
          background: "linear-gradient(45deg,#7c3aed,#06b6d4)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
        }}
      >
        Admin Panel
      </Typography>

      <List>
        {menuItems.map((item) => (
          <ListItemButton
            key={item}
            selected={selected === item}
            onClick={() => setSelected(item)}
            sx={{
              borderRadius: 2,
              mb: 1,
              "&.Mui-selected": {
                background: "linear-gradient(45deg,#7c3aed,#06b6d4)",
              },
            }}
          >
            <ListItemText primary={item} />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
}

export default AdminSidebar;