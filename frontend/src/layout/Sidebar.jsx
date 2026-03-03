import { Drawer, List, ListItemButton, ListItemText } from "@mui/material";
import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <Drawer
      variant="permanent"
      sx={{
        '& .MuiDrawer-paper': {
          width: 250,
          background: "linear-gradient(180deg,#1a1a2e,#16213e)",
          color: "white",
          borderRight: "1px solid rgba(255,255,255,0.1)"
        }
      }}
    >
      <List>
        <ListItemButton component={Link} to="/dashboard">
          <ListItemText primary="Dashboard" />
        </ListItemButton>
        <ListItemButton component={Link} to="/ai">
          <ListItemText primary="AI Insights" />
        </ListItemButton>
      </List>
    </Drawer>
  );
}

export default Sidebar;