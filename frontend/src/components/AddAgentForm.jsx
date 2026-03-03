import {
    Box,
    TextField,
    Typography,
    Button,
    MenuItem,
    CircularProgress,
  } from "@mui/material";
  import { motion } from "framer-motion";
  import { useState } from "react";
  
  function AddAgentForm() {
    const [formData, setFormData] = useState({
      name: "",
      email: "",
      region: "",
      target: "",
      commissionModel: "",
    });
  
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
  
    const regions = ["North", "South", "East", "West"];
    const commissionModels = [
      "Standard Percentage",
      "Tier Based",
      "Performance Incentive",
    ];
  
    const handleChange = (e) => {
      setFormData({ ...formData, [e.target.name]: e.target.value });
    };
  
    const handleSubmit = async () => {
      setLoading(true);
  
      setTimeout(() => {
        setLoading(false);
        setSuccess(true);
        setFormData({
          name: "",
          email: "",
          region: "",
          target: "",
          commissionModel: "",
        });
      }, 1200);
    };
  
    const inputStyles = {
      mb: 3,
      "& .MuiOutlinedInput-root": {
        color: "white",
        "& fieldset": {
          borderColor: "rgba(255,255,255,0.3)",
        },
        "&:hover fieldset": {
          borderColor: "#7c3aed",
        },
        "&.Mui-focused fieldset": {
          borderColor: "#06b6d4",
          boxShadow: "0 0 10px #06b6d4",
        },
      },
      "& .MuiInputLabel-root": {
        color: "#ccc",
      },
      "& .MuiInputLabel-root.Mui-focused": {
        color: "#06b6d4",
      },
      "& input::placeholder": {
        color: "#aaa",
        opacity: 1,
      },
    };
  
    return (
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
        <Box
          sx={{
            maxWidth: 600,
            p: 4,
            borderRadius: 4,
            backdropFilter: "blur(20px)",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            boxShadow: "0 0 40px rgba(124,58,237,0.3)",
          }}
        >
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
            Add New Agent
          </Typography>
  
          <TextField
            fullWidth
            label="Agent Name"
            name="name"
            placeholder="Enter full name"
            value={formData.name}
            onChange={handleChange}
            sx={inputStyles}
          />
  
          <TextField
            fullWidth
            label="Email"
            name="email"
            placeholder="agent@email.com"
            value={formData.email}
            onChange={handleChange}
            sx={inputStyles}
          />
  
          <TextField
            select
            fullWidth
            label="Region"
            name="region"
            value={formData.region}
            onChange={handleChange}
            sx={inputStyles}
          >
            {regions.map((region) => (
              <MenuItem key={region} value={region}>
                {region}
              </MenuItem>
            ))}
          </TextField>
  
          <TextField
            fullWidth
            label="Target Sales (Annual)"
            name="target"
            type="number"
            placeholder="e.g. 500000"
            value={formData.target}
            onChange={handleChange}
            sx={inputStyles}
          />
  
          <TextField
            select
            fullWidth
            label="Commission Model"
            name="commissionModel"
            value={formData.commissionModel}
            onChange={handleChange}
            sx={inputStyles}
          >
            {commissionModels.map((model) => (
              <MenuItem key={model} value={model}>
                {model}
              </MenuItem>
            ))}
          </TextField>
  
          <Button
            fullWidth
            variant="contained"
            onClick={handleSubmit}
            disabled={loading}
            sx={{
              mt: 2,
              background: "linear-gradient(45deg,#7c3aed,#06b6d4)",
              fontWeight: 600,
            }}
          >
            {loading ? <CircularProgress size={24} /> : "Create Agent"}
          </Button>
  
          {success && (
            <Typography sx={{ mt: 2, color: "#22c55e" }}>
              ✅ Agent successfully created!
            </Typography>
          )}
        </Box>
      </motion.div>
    );
  }
  
  export default AddAgentForm;