import { Drawer, List, ListItem, ListItemIcon, ListItemText } from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";
import Inventory2Icon from "@mui/icons-material/Inventory2";

const drawerWidth = 240;

export default function Sidebar({ currentPage, setCurrentPage }) {
  return (
    <Drawer
      variant="permanent"
      sx={{
        width: drawerWidth,
        [`& .MuiDrawer-paper`]: {
          width: drawerWidth,
          mt: 8,
          background: "linear-gradient(180deg, #1976D2, #63a4ff)",
          color: "#fff",
          borderRight: "0",
          boxShadow: "2px 0 5px rgba(0,0,0,0.1)",
        },
      }}
    >
      <List>
        <ListItem
          button
          selected={currentPage === "dashboard"}
          onClick={() => setCurrentPage("dashboard")}
          sx={{
            "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" },
            borderRadius: 1,
            m: 0.5,
          }}
        >
          <ListItemIcon sx={{ color: "#fff" }}>
            <DashboardIcon />
          </ListItemIcon>
          <ListItemText primary="Dashboard" />
        </ListItem>

        <ListItem
          button
          selected={currentPage === "products"}
          onClick={() => setCurrentPage("products")}
          sx={{
            "&:hover": { backgroundColor: "rgba(255,255,255,0.1)" },
            borderRadius: 1,
            m: 0.5,
          }}
        >
          <ListItemIcon sx={{ color: "#fff" }}>
            <Inventory2Icon />
          </ListItemIcon>
          <ListItemText primary="Products" />
        </ListItem>
      </List>
    </Drawer>
  );
}
