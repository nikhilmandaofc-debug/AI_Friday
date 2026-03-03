import {
    Box,
    Typography,
    TextField,
    MenuItem,
    Grid,
    Card,
  } from "@mui/material";
  import { useState } from "react";
  import { motion } from "framer-motion";
  import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    ResponsiveContainer,
    LineChart,
    Line,
  } from "recharts";
  
  function AgentPerformance() {
    const [region, setRegion] = useState("North");
    const [agent, setAgent] = useState("John Carter");
  
    const regions = ["North", "South", "East", "West"];
    const agents = ["John Carter", "Priya Sharma", "David Lee"];
  
    const data = [
      { month: "Jan", sales: 120000, commission: 15000 },
      { month: "Feb", sales: 180000, commission: 22000 },
      { month: "Mar", sales: 150000, commission: 18000 },
      { month: "Apr", sales: 200000, commission: 26000 },
    ];
  
    return (
      <Box sx={{ width: "100%" }}>
        
        {/* TITLE */}
        <Typography
          variant="h5"
          sx={{
            mb: 4,
            fontWeight: 700,
            background: "linear-gradient(45deg,#7c3aed,#06b6d4)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          Agent Performance Analytics
        </Typography>
  
        {/* FILTER SECTION */}
        <Grid container spacing={3} sx={{ mb: 5 }}>
          
         <Grid item xs={12} sm={6} md={9}>
            <TextField
              select
              fullWidth
              label="Select Region"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              sx={{
                minWidth: 380,
                ...inputStyle
              }}
            >
              {regions.map((r) => (
                <MenuItem key={r} value={r}>
                  {r}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
  
          <Grid item xs={12} sm={6} md={6}>
            <TextField
              select
              fullWidth
              label="Select Agent"
              value={agent}
              onChange={(e) => setAgent(e.target.value)}
              sx={{
                minWidth: 380,
                ...inputStyle
              }}
            >
              {agents.map((a) => (
                <MenuItem key={a} value={a}>
                  {a}
                </MenuItem>
              ))}
            </TextField>
          </Grid>
        </Grid>
  
        {/* KPI CARDS */}
        <Grid container spacing={4} sx={{ mb: 5 }}>
          <Grid item xs={12} sm={6} md={4}>
            <KpiCard title="Total Sales" value="$650,000" />
          </Grid>
  
          <Grid item xs={12} sm={6} md={4}>
            <KpiCard title="Total Commission" value="$81,000" />
          </Grid>
  
          <Grid item xs={12} sm={12} md={4}>
            <KpiCard title="Target Achievement" value="92%" />
          </Grid>
        </Grid>
  
        {/* CHARTS */}
        <Grid container spacing={4}>
  
  {/* SALES CHART */}
  <Grid item xs={12} md={6}>
    <Card
      sx={{
        p: 4,
        borderRadius: 4,
        backdropFilter: "blur(20px)",
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      <Typography sx={{ mb: 3, color: "#aaa", fontSize: 18 }}>
        Monthly Sales Trend
      </Typography>

      <ResponsiveContainer width="100%" height={380}>
        <BarChart data={data}>
          <defs>
            <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.9}/>
              <stop offset="95%" stopColor="#7c3aed" stopOpacity={0.3}/>
            </linearGradient>
          </defs>

          <CartesianGrid strokeDasharray="3 3" stroke="#2c2c44" />
          <XAxis
            dataKey="month"
            stroke="#aaa"
            tick={{ fontSize: 14 }}
          />
          <YAxis
            stroke="#aaa"
            tick={{ fontSize: 14 }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1e1e2f",
              border: "none",
              borderRadius: "8px",
              color: "white",
            }}
          />
          <Bar
            dataKey="sales"
            fill="url(#salesGradient)"
            radius={[12, 12, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </Card>
  </Grid>

  {/* COMMISSION CHART */}
  <Grid item xs={12} md={6}>
    <Card
      sx={{
        p: 4,
        borderRadius: 4,
        backdropFilter: "blur(20px)",
        background: "rgba(255,255,255,0.05)",
        border: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      <Typography sx={{ mb: 3, color: "#aaa", fontSize: 18 }}>
        Monthly Commission Trend
      </Typography>

      <ResponsiveContainer width="100%" height={380}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#2c2c44" />
          <XAxis
            dataKey="month"
            stroke="#aaa"
            tick={{ fontSize: 14 }}
          />
          <YAxis
            stroke="#aaa"
            tick={{ fontSize: 14 }}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#1e1e2f",
              border: "none",
              borderRadius: "8px",
              color: "white",
            }}
          />
          <Line
            type="monotone"
            dataKey="commission"
            stroke="#06b6d4"
            strokeWidth={4}
            dot={{ r: 6 }}
            activeDot={{ r: 8 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  </Grid>

</Grid>
      </Box>
    );
  }
  
  const inputStyle = {
    "& .MuiOutlinedInput-root": {
      background: "rgba(255,255,255,0.05)",
      borderRadius: "12px",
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
  };
  
  function KpiCard({ title, value }) {
    return (
      <motion.div whileHover={{ scale: 1.05 }}>
        <Card
          sx={{
            p: 3,
            borderRadius: 4,
            backdropFilter: "blur(20px)",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            textAlign: "center",
          }}
        >
          <Typography sx={{ color: "#aaa", mb: 1 }}>
            {title}
          </Typography>
  
          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
              background: "linear-gradient(45deg,#7c3aed,#06b6d4)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            {value}
          </Typography>
        </Card>
      </motion.div>
    );
  }
  
  function GlassCard({ title, children }) {
    return (
      <Card
        sx={{
          p: 3,
          borderRadius: 4,
          backdropFilter: "blur(20px)",
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.1)",
        }}
      >
        <Typography sx={{ mb: 2, color: "#aaa" }}>
          {title}
        </Typography>
        {children}
      </Card>
    );
  }
  
  export default AgentPerformance;