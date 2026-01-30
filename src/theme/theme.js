import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: { main: "#1E88E5" },    // bright blue
    secondary: { main: "#FF6F00" },  // orange
    success: { main: "#43A047" },
    warning: { main: "#FDD835" },
    error: { main: "#E53935" },
    background: { default: "#f4f6f8" }
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: "Roboto, Arial, sans-serif",
    fontWeightBold: 700,
  },
});

export default theme;
