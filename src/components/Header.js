import { AppBar, Toolbar, Typography } from "@mui/material";

export default function Header() {
  return (
    <AppBar position="fixed" sx={{ background: "linear-gradient(90deg, #1E88E5, #42A5F5)", boxShadow: "0 4px 10px rgba(0,0,0,0.2)" }}>
      <Toolbar>
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          Product & Stock Management
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
