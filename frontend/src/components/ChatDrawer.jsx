import { Drawer, Box, Typography, TextField, Button } from "@mui/material";
import { useState } from "react";

function ChatDrawer({ open, setOpen }) {
  const [message, setMessage] = useState("");

  return (
    <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
      <Box sx={{ width: 350, p: 3 }}>
        <Typography variant="h6" sx={{ mb: 2 }}>
          🤖 AI Assistant
        </Typography>

        <Box sx={{ height: 400, overflowY: "auto", mb: 2 }}>
          {/* Later connect to backend */}
          <Typography sx={{ opacity: 0.6 }}>
            Ask about agent performance, commissions, anomalies...
          </Typography>
        </Box>

        <TextField
          fullWidth
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Ask something..."
          sx={{ mb: 2 }}
        />

        <Button fullWidth variant="contained">
          Send
        </Button>
      </Box>
    </Drawer>
  );
}

export default ChatDrawer;