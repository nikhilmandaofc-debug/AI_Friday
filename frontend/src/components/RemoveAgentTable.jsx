import {
    Box,
    Typography,
    TextField,
    IconButton,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    Paper,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
  } from "@mui/material";
  import DeleteIcon from "@mui/icons-material/Delete";
  import { motion, AnimatePresence } from "framer-motion";
  import { useState } from "react";
  
  function RemoveAgentTable() {
    const [agents, setAgents] = useState([
      { id: 1, name: "John Carter", email: "john@email.com", region: "North" },
      { id: 2, name: "Priya Sharma", email: "priya@email.com", region: "South" },
      { id: 3, name: "David Lee", email: "david@email.com", region: "East" },
    ]);
  
    const [search, setSearch] = useState("");
    const [selectedAgent, setSelectedAgent] = useState(null);
  
    const filteredAgents = agents.filter(
      (agent) =>
        agent.name.toLowerCase().includes(search.toLowerCase()) ||
        agent.email.toLowerCase().includes(search.toLowerCase()) ||
        agent.region.toLowerCase().includes(search.toLowerCase())
    );
  
    const handleDelete = () => {
      setAgents(agents.filter((a) => a.id !== selectedAgent.id));
      setSelectedAgent(null);
    };
  
    return (
      <Box>
        <Typography
          variant="h5"
          sx={{
            mb: 3,
            fontWeight: 700,
            background: "linear-gradient(45deg,#7c3aed,#06b6d4)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Remove Agent
        </Typography>
  
        {/* Search Bar */}
        <TextField
          fullWidth
          placeholder="Search by name, email or region..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{
            mb: 3,
            "& .MuiOutlinedInput-root": {
              color: "white",
              "& fieldset": { borderColor: "rgba(255,255,255,0.3)" },
              "&:hover fieldset": { borderColor: "#7c3aed" },
              "&.Mui-focused fieldset": {
                borderColor: "#06b6d4",
                boxShadow: "0 0 10px #06b6d4",
              },
            },
            "& input::placeholder": {
              color: "#aaa",
              opacity: 1,
            },
          }}
        />
  
        {/* Table */}
        <Paper
          sx={{
            backdropFilter: "blur(20px)",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ color: "white" }}>Name</TableCell>
                <TableCell sx={{ color: "white" }}>Email</TableCell>
                <TableCell sx={{ color: "white" }}>Region</TableCell>
                <TableCell sx={{ color: "white" }}>Action</TableCell>
              </TableRow>
            </TableHead>
  
            <TableBody>
              <AnimatePresence>
                {filteredAgents.map((agent) => (
                  <motion.tr
                    key={agent.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <TableCell sx={{ color: "white" }}>{agent.name}</TableCell>
                    <TableCell sx={{ color: "white" }}>{agent.email}</TableCell>
                    <TableCell sx={{ color: "white" }}>{agent.region}</TableCell>
                    <TableCell>
                      <IconButton
                        sx={{
                          color: "#ef4444",
                          "&:hover": {
                            background: "rgba(239,68,68,0.2)",
                          },
                        }}
                        onClick={() => setSelectedAgent(agent)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </TableBody>
          </Table>
        </Paper>
  
        {/* Confirmation Dialog */}
        <Dialog
          open={Boolean(selectedAgent)}
          onClose={() => setSelectedAgent(null)}
        >
          <DialogTitle>Confirm Delete</DialogTitle>
          <DialogContent>
            Are you sure you want to remove{" "}
            <strong>{selectedAgent?.name}</strong>?
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setSelectedAgent(null)}>Cancel</Button>
            <Button color="error" onClick={handleDelete}>
              Delete
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    );
  }
  
  export default RemoveAgentTable;