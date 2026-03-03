import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: { main: "#7c3aed" },
    secondary: { main: "#06b6d4" },
    background: {
      default: "#0f0f1a",
      paper: "rgba(255,255,255,0.05)"
    }
  },
  typography: {
    fontFamily: "Poppins, sans-serif"
  }
});

export default theme;