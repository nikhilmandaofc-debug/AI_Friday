import { Box } from "@mui/material";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

function MainLayout({ children }) {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh", background: "#0f0f1a" }}>
      <Sidebar />
      <Box sx={{ flexGrow: 1 }}>
        <Topbar />
        <Box sx={{ p: 4 }}>{children}</Box>
      </Box>
    </Box>
  );
}

export default MainLayout;